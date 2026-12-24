CREATE TABLE public.waitlist_weekly_reports (week_start timestamptz PRIMARY KEY, week_end timestamptz NOT NULL, status text NOT NULL DEFAULT 'generating' CHECK (status IN ('generating','ready','failed')), metrics jsonb NOT NULL, summary text, model text NOT NULL DEFAULT 'openai/gpt-6-astra', generated_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), CHECK (week_end > week_start));
GRANT SELECT ON public.waitlist_weekly_reports TO authenticated;
GRANT ALL ON public.waitlist_weekly_reports TO service_role;
ALTER TABLE public.waitlist_weekly_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read weekly reports" ON public.waitlist_weekly_reports FOR SELECT TO authenticated USING (public.has_role((SELECT auth.uid()), 'admin'));
CREATE INDEX IF NOT EXISTS waitlist_joined_at_report_idx ON public.waitlist(joined_at);
CREATE INDEX IF NOT EXISTS waitlist_demo_requested_at_report_idx ON public.waitlist(demo_requested_at) WHERE demo_requested = true;
CREATE OR REPLACE FUNCTION public.waitlist_weekly_metrics(_start timestamptz, _end timestamptz) RETURNS jsonb LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
SELECT jsonb_build_object(
 'new_signups', (SELECT count(*) FROM public.waitlist WHERE joined_at >= _start AND joined_at < _end),
 'new_early_testers', (SELECT count(*) FROM public.waitlist WHERE joined_at >= _start AND joined_at < _end AND early_tester = true),
 'new_signup_demo_requests', (SELECT count(*) FROM public.waitlist WHERE joined_at >= _start AND joined_at < _end AND demo_requested = true AND demo_requested_at < _end),
 'demo_requests_this_week', (SELECT count(*) FROM public.waitlist WHERE demo_requested = true AND demo_requested_at >= _start AND demo_requested_at < _end),
 'previous_week_signups', (SELECT count(*) FROM public.waitlist WHERE joined_at >= _start - interval '7 days' AND joined_at < _start),
 'channels', COALESCE((SELECT jsonb_agg(to_jsonb(c)) FROM (SELECT CASE WHEN referral_channel IN ('direct','copy','whatsapp','linkedin','x','email') THEN referral_channel ELSE 'other' END AS channel, count(*) AS signups FROM public.waitlist WHERE joined_at >= _start AND joined_at < _end GROUP BY 1 ORDER BY 2 DESC,1) c),'[]'::jsonb)
) $$;
REVOKE ALL ON FUNCTION public.waitlist_weekly_metrics(timestamptz,timestamptz) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.waitlist_weekly_metrics(timestamptz,timestamptz) TO authenticated,service_role;