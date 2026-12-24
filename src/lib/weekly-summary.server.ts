import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { completedWeek, weeklyMetricsSchema, weeklyPrompt } from "./weekly-summary";

// Shared by the authenticated dashboard action and the trusted weekly workflow.
export async function generateWeeklyReport(at: string) {
  const { start, end } = completedWeek(new Date(at));
  const existing = await supabaseAdmin.from("waitlist_weekly_reports").select("status").eq("week_start", start).maybeSingle();
  if (existing.error) throw new Error("Weekly report storage is unavailable.");
  if (existing.data) return { status: existing.data.status };
  const result = await supabaseAdmin.rpc("waitlist_weekly_metrics", { _start: start, _end: end });
  if (result.error) throw new Error("Weekly totals are unavailable.");
  const metrics = weeklyMetricsSchema.parse(result.data);
  const claim = await supabaseAdmin.from("waitlist_weekly_reports").insert({ week_start: start, week_end: end, metrics, status: "generating" });
  if (claim.error?.code === "23505") return { status: "generating" };
  if (claim.error) throw new Error("Weekly report storage is unavailable.");
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      input: weeklyPrompt(metrics, start, end),
      reasoning: { effort: "low" },
    });
    let text = "";
    let completed = false;
    let rejected = false;
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta;
      if (event.type === "response.refusal.delta") rejected = true;
      if (event.type === "response.completed") completed = event.response.status === "completed";
      if (event.type === "response.incomplete") rejected = true;
    }
    if (!completed || rejected || !text.trim()) throw new Error("No completed weekly summary was returned.");
    const saved = await supabaseAdmin.from("waitlist_weekly_reports").update({ status: "ready", summary: text.trim(), generated_at: new Date().toISOString() }).eq("week_start", start);
    if (saved.error) throw new Error("Weekly summary could not be saved.");
    return { status: "ready" };
  } catch (error) {
    // Never automatically replay a call with an unknown or potentially billed outcome.
    console.error("Weekly summary generation failed", error instanceof GatewayError ? { code: error.code, outcome: error.outcome, ids: error.ids } : { reason: "Generation or storage failed" });
    const saved = await supabaseAdmin.from("waitlist_weekly_reports").update({ status: "failed", summary: null }).eq("week_start", start);
    if (saved.error) console.error("Weekly report failure status could not be saved");
    return { status: "failed" };
  }
}