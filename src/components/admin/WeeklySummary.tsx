import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CalendarDays, FileText, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { createWeeklyReport, getWeeklyReports } from "@/lib/admin.functions";
import { completedWeek } from "@/lib/weekly-summary";
import { weeklyOverviewSchema } from "@/lib/dashboard-overview";

export const weeklyReportOptions = () => queryOptions({ queryKey: ["admin-weekly-reports"], queryFn: () => getWeeklyReports(), staleTime: 30000, retry: false });
const dateLabel = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function WeeklySummary({ canManage = false }: { canManage?: boolean }) {
  const { data: reports } = useSuspenseQuery(weeklyReportOptions());
  const client = useQueryClient();
  const generate = useServerFn(createWeeklyReport);
  const week = completedWeek(new Date());
  const current = reports.find(report => new Date(report.week_start).toISOString() === week.start);
  const metrics = current ? weeklyOverviewSchema.safeParse(current.metrics) : null;
  const mutation = useMutation({
    mutationFn: generate,
    retry: false,
    onSuccess: async result => {
      await client.invalidateQueries({ queryKey: ["admin-weekly-reports"] });
      if (result.status === "ready") toast.success("Your weekly summary is ready.");
      else if (result.status === "generating") toast.info("A report is already processing. Use Check for update to see its status.");
      else toast.error("The weekly summary couldn't finish. Your waitlist entries are still available.");
    },
    onError: () => toast.error("We couldn't reach the summary service. Check for update before trying again."),
  });
  const reportEnd = new Date(week.end);
  reportEnd.setUTCDate(reportEnd.getUTCDate() - 1);
  return <section aria-labelledby="weekly-summary-heading" className="mb-10 rounded-3xl border border-border bg-card p-6 sm:p-8">
    <div className="flex flex-wrap items-start justify-between gap-5">
      <div><div className="flex items-center gap-2 text-primary text-sm"><CalendarDays size={18} />Weekly intelligence</div><h2 id="weekly-summary-heading" className="text-2xl text-heading font-semibold mt-3">AI weekly summary</h2><p className="text-muted-foreground text-sm mt-2">{dateLabel(week.start)} to {dateLabel(reportEnd.toISOString())} · UTC</p></div>
      {!current && canManage && <button className="btn-primary rounded-full px-5 py-3 inline-flex gap-2 items-center disabled:opacity-60" disabled={mutation.isPending} onClick={() => mutation.mutate({})}>{mutation.isPending ? <LoaderCircle size={18} className="animate-spin" /> : <FileText size={18} />}{mutation.isPending ? "Creating summary…" : "Generate weekly summary"}</button>}
      {current?.status === "generating" && <button className="rounded-full border border-border px-5 py-3 text-primary" onClick={() => client.invalidateQueries({ queryKey: ["admin-weekly-reports"] })}>Check for update</button>}
    </div>
    {metrics?.success && <dl className="grid sm:grid-cols-3 gap-5 mt-6 border-y border-border py-5">{[
      ["New signups", metrics.data.new_signups],
      ["New Early Tester requests", metrics.data.new_early_testers],
      ["Demo requests this week", metrics.data.demo_requests_this_week],
    ].map(([label, value]) => <div key={label}><dt className="text-sm text-muted-foreground">{label}</dt><dd className="text-2xl text-heading font-semibold mt-1">{value}</dd></div>)}</dl>}
    {current?.status === "ready" && <><p className="whitespace-pre-wrap text-foreground leading-relaxed mt-6">{current.summary}</p><p className="text-xs text-muted-foreground mt-5">AI-generated using aggregate totals only. Review suggestions before acting. Created {current.generated_at ? dateLabel(current.generated_at) : "this week"}.</p></>}
    {current?.status === "generating" && <p role="status" className="text-muted-foreground mt-6">The report is processing. Check for an update without starting another AI call.</p>}
    {current?.status === "failed" && <p role="alert" className="text-muted-foreground mt-6">This week's AI summary couldn't finish. The totals above remain available. Failed calls aren't automatically repeated; the next scheduled report covers the following week.</p>}
    {!current && <p className="text-muted-foreground mt-6">{canManage ? "Create a briefing for the last completed week, or wait for the Monday report." : "No summary is available for the last completed week yet. The owner can create it, or it will be prepared by the Monday report."} No names, emails or phone numbers are sent to AI Gateway.</p>}
    <p className="text-xs text-muted-foreground mt-5">Runs Mondays, 09:00–09:59 UTC, after publishing. Early Tester counts are requests, not approvals. Demo totals include requests from earlier signups.</p>
    {reports.filter(report => new Date(report.week_start).toISOString() !== week.start).map(report => <details key={report.week_start} className="border-t border-border mt-5 pt-4"><summary className="cursor-pointer text-primary">Week of {dateLabel(report.week_start)} · {report.status}</summary><p className="whitespace-pre-wrap leading-relaxed mt-3 text-muted-foreground">{report.status === "ready" ? report.summary : "No completed AI summary is available for this week."}</p></details>)}
  </section>;
}