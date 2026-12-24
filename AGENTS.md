<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application decisions
- Keep admin roles in public.user_roles; verify admin-only mutations with the authenticated caller client. Dashboard reads use can_view_dashboard and matching RLS to allow email-invited read-only viewers; never grant viewer invitations an admin role.
- Persist referral attribution and share actions in Lovable Cloud, using opaque public share codes and private confirmation tokens; never expose waitlist IDs or private fields in shared links.
- Generate weekly reports through a shared server-only AI Gateway helper used by the admin action and App Workflow; send SQL aggregates only, persist one report per completed UTC week, and never replay failed inference automatically.
