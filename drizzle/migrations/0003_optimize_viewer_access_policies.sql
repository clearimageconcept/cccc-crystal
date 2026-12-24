ALTER POLICY "Admins list viewers" ON public.dashboard_viewers USING ((SELECT public.has_role((SELECT auth.uid()),'admin')));
ALTER POLICY "Admins add viewers" ON public.dashboard_viewers WITH CHECK ((SELECT public.has_role((SELECT auth.uid()),'admin')) AND invited_by = (SELECT auth.uid()));
ALTER POLICY "Admins remove viewers" ON public.dashboard_viewers USING ((SELECT public.has_role((SELECT auth.uid()),'admin')));
ALTER POLICY "Admins read waitlist" ON public.waitlist USING ((SELECT public.can_view_dashboard()));
DROP POLICY "Invited viewers read waitlist" ON public.waitlist;
ALTER POLICY "Admins read shares" ON public.referral_shares USING ((SELECT public.can_view_dashboard()));
DROP POLICY "Invited viewers read shares" ON public.referral_shares;
ALTER POLICY "Admins read weekly reports" ON public.waitlist_weekly_reports USING ((SELECT public.can_view_dashboard()));
DROP POLICY "Invited viewers read weekly reports" ON public.waitlist_weekly_reports;