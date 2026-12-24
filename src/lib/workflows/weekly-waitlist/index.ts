import { createWorkflow } from "@lovable.dev/workflows-sdk";

export const weeklyWaitlist = createWorkflow({
  id: "weekly-waitlist",
  version: "v1",
  description: "Creates a private AI briefing of the last completed week's waitlist activity for the admin dashboard.",
}).handler(async (ctx) => {
  const at = await ctx.now({ id: "report-time", meta: { title: "Set reporting time", description: "Sets a stable reporting time for the last completed UTC week." } });
  const report = await ctx.step("generate-weekly-report", async () => {
    const { generateWeeklyReport } = await import("../../weekly-summary.server");
    return generateWeeklyReport(new Date(at).toISOString());
  }, { timeout: 600000, retry: { maxAttempts: 1 }, meta: {
    title: "Create weekly briefing",
    description: `Creates and saves a private AI weekly briefing for the admin dashboard.
- Covers the last completed Monday-to-Sunday week in UTC.
- Counts new signups, their Early Tester requests, and demo requests recorded during that week, including older signups.
- Sends only aggregate counts and channel labels to AI Gateway, never names, emails or phone numbers.
- Reuses an existing report and never automatically repeats a failed AI call.
- Sends no emails and does not grant tester or demo access.`,
  } });
  return report;
});