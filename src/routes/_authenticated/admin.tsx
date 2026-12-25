import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { getAdminWaitlist, getDashboardOverview } from "@/lib/admin.functions";
import { supabase } from "@/integrations/supabase/client";
import { Users, FlaskConical, MonitorPlay, ArrowLeft, LogOut, CalendarDays } from "lucide-react";
import { WeeklySummary, weeklyReportOptions } from "@/components/admin/WeeklySummary";

import { ViewerAccess, dashboardAccessOptions } from "@/components/admin/ViewerAccess";

const options = (page: number, filter: "all" | "early" | "demo", q: string) => queryOptions({ queryKey: ["admin-waitlist", page, filter, q], queryFn: () => getAdminWaitlist({ data: { page, filter, q } }) });
const overviewOptions = () => queryOptions({ queryKey: ["dashboard-overview"], queryFn: () => getDashboardOverview(), staleTime: 0 });
export const Route = createFileRoute("/_authenticated/admin")({
  validateSearch: (s: Record<string, unknown>): { page?: number; filter?: string; q?: string } => ({ ...(typeof s.page === "number" ? { page: s.page } : {}), ...(typeof s.filter === "string" ? { filter: s.filter } : {}), ...(typeof s.q === "string" ? { q: s.q } : {}) }),
  loaderDeps: ({ search }) => ({ page: Math.max(1, Math.min(100000, Math.floor(search.page ?? 1))), filter: search.filter === "early" || search.filter === "demo" ? search.filter : "all" as const, q: (search.q ?? "").slice(0, 100) }),
  loader: async ({ context, deps }) => {
    const [access] = await Promise.all([context.queryClient.fetchQuery(dashboardAccessOptions()), context.queryClient.fetchQuery(overviewOptions()), context.queryClient.ensureQueryData(weeklyReportOptions())]);
    if (access.canManage) await context.queryClient.ensureQueryData(options(deps.page, deps.filter, deps.q));
    else context.queryClient.removeQueries({ queryKey: ["admin-waitlist"] });
  },
  head: () => ({ meta: [{ title: "Waitlist admin | CIROAS" }, { name: "description", content: "Private CIROAS waitlist and referral review." }, { name: "robots", content: "noindex, nofollow" }, { property: "og:title", content: "CIROAS admin" }, { property: "og:description", content: "Private waitlist review." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return <main className="mx-auto max-w-lg px-6 py-32 text-center"><h1 className="text-3xl text-heading">Dashboard access required</h1><p className="mt-4 text-muted-foreground">This account cannot load the private waitlist. Ask the owner to add your email as a viewer, or try again if your connection failed.</p><button className="btn-primary rounded-full px-6 py-3 mt-6" onClick={async () => { await router.invalidate(); reset(); }}>Try again</button><Link to="/auth" className="block mt-6 text-primary">Return to admin sign-in</Link></main>;
  },
  notFoundComponent: () => <Link to="/">Return home</Link>,
  pendingComponent: () => <p className="p-16 text-muted-foreground">Loading private waitlist…</p>,
  component: AdminPage,
});

function AdminPage() {
  const { data } = useSuspenseQuery(overviewOptions());
  const { data: access } = useSuspenseQuery(dashboardAccessOptions());
  const navigate = Route.useNavigate();
  const client = useQueryClient();
  async function signOut() {
    await client.cancelQueries(); client.clear(); await supabase.auth.signOut(); await navigate({ to: "/auth", replace: true });
  }
  return <main className="mx-auto max-w-6xl px-6 py-10">
    <header className="flex flex-wrap justify-between gap-4 border-b border-border pb-8"><div><Link to="/" className="inline-flex gap-2 items-center text-primary text-sm"><ArrowLeft size={16} />CIROAS home</Link><h1 className="text-4xl text-heading font-semibold mt-6">Waitlist overview</h1><p className="text-muted-foreground mt-2">{access.canManage ? "Private signup, early tester and demo request review." : "Waitlist totals and saved AI weekly summaries."}</p></div><button onClick={signOut} className="inline-flex items-center self-start gap-2 rounded-full border border-border px-4 py-2 text-sm"><LogOut size={16} />Sign out</button></header>
    <section aria-label="Waitlist totals" className="py-8">
      <div className="grid sm:grid-cols-3 gap-5">{[{ label: "Waitlist signups", value: data.total, Icon: Users }, { label: "Early Testers", value: data.early_testers, Icon: FlaskConical }, { label: "Demo requests", value: data.demo_requests, Icon: MonitorPlay }].map(({ label, value, Icon }) => <div key={label} className="rounded-2xl bg-accent p-6"><Icon className="text-primary" size={22} /><p className="text-muted-foreground mt-3">{label}</p><p className="text-4xl text-heading mt-2 font-display">{value}</p></div>)}</div>
      <div className="grid sm:grid-cols-2 gap-5 mt-5">{[{ label: "Signups in the last 7 days", value: data.last_7_days }, { label: "Signups in the last 30 days", value: data.last_30_days }].map(({ label, value }) => <div key={label} className="rounded-2xl border border-border bg-card p-6"><CalendarDays className="text-primary" size={22} /><p className="text-muted-foreground mt-3">{label}</p><p className="text-4xl text-heading mt-2 font-display">{value}</p></div>)}</div>
      <p className="text-xs text-muted-foreground mt-4">Rolling periods ending {new Date(data.as_of).toLocaleString("en-GB", { timeZone: "UTC" })} UTC. One month is shown as the last 30 days. Early Testers are requests, not approvals.</p>
    </section>
    <ViewerAccess />
    <WeeklySummary canManage={access.canManage} />
    {access.canManage && <OwnerDetails />}
  </main>;
}

function OwnerDetails() {
  const deps = Route.useLoaderDeps();
  const { data } = useSuspenseQuery(options(deps.page, deps.filter, deps.q));
  const navigate = Route.useNavigate();
  return <>
    <section className="mb-10"><h2 className="text-2xl text-heading font-semibold mb-5">Referral channels</h2><div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead className="bg-muted"><tr>{["Channel", "Share actions", "Referred signups", "All signups"].map(h => <th key={h} className="p-4">{h}</th>)}</tr></thead><tbody>{Array.from(new Set([...data.summary.channels.map(c => c.channel), ...data.summary.shares.map(c => c.channel)])).map(channel => <tr key={channel} className="border-b border-border"><td className="p-4 capitalize">{channel}</td><td className="p-4">{data.summary.shares.find(c => c.channel === channel)?.shares ?? 0}</td><td className="p-4">{data.summary.channels.find(c => c.channel === channel)?.referred_signups ?? 0}</td><td className="p-4">{data.summary.channels.find(c => c.channel === channel)?.signups ?? 0}</td></tr>)}</tbody></table></div><p className="text-xs text-muted-foreground mt-3">Shares count share actions, not delivered messages. Signups use the referral link and its channel.</p></section>
    <section><h2 className="text-2xl text-heading font-semibold">Signups</h2><div className="flex flex-wrap items-center gap-3 my-5">{([['all','All signups'],['early','Early Testers'],['demo','Demo requests']] as const).map(([filter,label]) => <button key={filter} aria-pressed={deps.filter === filter} onClick={() => navigate({ search: prev => ({ ...prev, filter, page: 1 }) })} className={`rounded-full px-4 py-2 text-sm border ${deps.filter === filter ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>{label}</button>)}<form onSubmit={e => { e.preventDefault(); const q = String(new FormData(e.currentTarget).get("q") ?? ""); navigate({ search: prev => ({ ...prev, q, page: 1 }) }); }} className="flex gap-2"><input key={deps.q} name="q" aria-label="Search by email" defaultValue={deps.q} maxLength={100} placeholder="Search by email" className="border border-border rounded-lg px-3 py-2 bg-card text-sm" /><button className="text-primary text-sm px-2">Search</button></form></div>
    <div className="overflow-x-auto rounded-2xl border border-border"><table className="w-full text-sm text-left"><thead className="bg-muted"><tr>{["Name & email", "Company & phone", "Early Tester", "Demo access", "Source", "Joined"].map(h => <th key={h} className="p-4 whitespace-nowrap">{h}</th>)}</tr></thead><tbody>{data.rows.map(row => <tr key={row.id} className="border-t border-border"><td className="p-4"><p className="font-medium">{row.first_name} {row.last_name}</p><p className="text-muted-foreground">{row.email}</p></td><td className="p-4"><p>{row.company || "Individual"}</p><p className="text-muted-foreground">{row.phone || "Not supplied"}</p></td><td className="p-4">{row.early_tester ? "Requested" : "No"}</td><td className="p-4">{row.demo_requested ? "Requested" : "No"}</td><td className="p-4 capitalize">{row.referral_channel}</td><td className="p-4 whitespace-nowrap">{new Date(row.joined_at).toLocaleDateString("en-GB")}</td></tr>)}</tbody></table>{!data.rows.length && <p className="p-8 text-muted-foreground text-center">No signups match this view.</p>}</div><div className="flex items-center justify-between mt-5 text-sm"><p>{data.total} matching signups · Page {deps.page}</p><div className="flex gap-4"><button disabled={deps.page <= 1} className="text-primary disabled:opacity-40" onClick={() => navigate({ search: prev => ({ ...prev, page: deps.page - 1 }) })}>Previous</button><button disabled={deps.page * 25 >= data.total} className="text-primary disabled:opacity-40" onClick={() => navigate({ search: prev => ({ ...prev, page: deps.page + 1 }) })}>Next</button></div></div></section>
  </>;
}