import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { addDashboardViewer, getDashboardAccess, removeDashboardViewer } from "@/lib/admin.functions";
import { viewerEmailSchema } from "@/lib/dashboard-viewers";

export const dashboardAccessOptions = () => queryOptions({ queryKey: ["dashboard-access"], queryFn: () => getDashboardAccess(), staleTime: 0 });

export function ViewerAccess() {
  const { data } = useSuspenseQuery(dashboardAccessOptions());
  const client = useQueryClient();
  const add = useServerFn(addDashboardViewer);
  const remove = useServerFn(removeDashboardViewer);
  const refresh = () => client.invalidateQueries({ queryKey: ["dashboard-access"] });
  const addMutation = useMutation({ mutationFn: add, onSuccess: async () => { await refresh(); toast.success("Viewer added. Share the dashboard link with them."); }, onError: () => toast.error("We couldn't add this viewer. Please try again.") });
  const removeMutation = useMutation({ mutationFn: remove, onSuccess: async () => { await refresh(); toast.success("Viewer access removed."); }, onError: () => toast.error("We couldn't remove access. Please try again.") });
  if (!data.canManage) return <p className="mb-8 text-muted-foreground">Read-only access to overview totals and saved AI weekly summaries. Signup lists and referral channels are private to the owner.</p>;
  return <section className="mb-10 rounded-3xl border border-border bg-card p-6" aria-labelledby="viewer-access-heading">
    <h2 id="viewer-access-heading" className="text-2xl text-heading font-semibold">Dashboard viewers</h2>
    <p className="mt-2 text-muted-foreground text-sm">Add an email for read-only access. Viewers cannot invite others or generate reports. No admin role is granted.</p>
    <form className="mt-5 flex flex-wrap gap-3" onSubmit={async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const parsed = viewerEmailSchema.safeParse({ email: new FormData(form).get("email") });
      if (!parsed.success) { toast.error("Enter a valid email address."); return; }
      try { await addMutation.mutateAsync({ data: parsed.data }); form.reset(); } catch { /* Mutation displays the error. */ }
    }}>
      <label className="flex-1 min-w-48 text-sm">Viewer email<input name="email" type="email" required maxLength={255} className="mt-1 block w-full rounded-xl border border-border bg-card px-4 py-3" placeholder="colleague@company.com" /></label>
      <button disabled={addMutation.isPending} className="btn-primary self-end rounded-full px-5 py-3 disabled:opacity-60">{addMutation.isPending ? "Adding viewer…" : "Add viewer"}</button>
    </form>
    <p className="mt-4 text-sm text-muted-foreground">Share your published site's /admin link with them. They must sign in with Google using that exact email. Adding access does not send an email.</p>
    <ul className="mt-5 divide-y divide-border">{data.viewers.map(viewer => <li key={viewer.email} className="flex flex-wrap justify-between gap-3 py-3"><span className="break-all">{viewer.email}</span><button disabled={removeMutation.isPending} onClick={() => removeMutation.mutate({ data: { email: viewer.email } })} aria-label={`Remove ${viewer.email}`} className="text-destructive text-sm disabled:opacity-60">Remove access</button></li>)}</ul>
    {!data.viewers.length && <p className="mt-4 text-muted-foreground text-sm">No viewers added yet.</p>}
  </section>;
}
