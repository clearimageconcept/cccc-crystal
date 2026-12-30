-- CIROAS waitlist schema: NEW EMPTY destination project only.
-- Run in the SQL Editor of the owner's new waitlist Supabase project.
-- This creates five application tables, indexes, access policies and dashboard functions.
-- It does not transfer existing rows, auth accounts, secrets, email, AI or schedules.
-- Never run against the live-product project or the existing Lovable Cloud backend.
BEGIN;
DO $$ BEGIN
  IF to_regclass('public.waitlist') IS NOT NULL
     OR to_regclass('public.user_roles') IS NOT NULL
     OR to_regclass('public.referral_shares') IS NOT NULL
     OR to_regclass('public.dashboard_viewers') IS NOT NULL
     OR to_regclass('public.waitlist_weekly_reports') IS NOT NULL THEN
    RAISE EXCEPTION 'Destination already has application tables; review before installing.';
  END IF;
END $$;


CREATE TABLE public.waitlist (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  company TEXT,
  job_title TEXT,
  country TEXT,
  business_type TEXT,
  monthly_ad_budget TEXT,
  preferred_platform TEXT,
  biggest_challenge TEXT,
  receive_updates BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX waitlist_email_idx ON public.waitlist (lower(email));

GRANT INSERT ON public.waitlist TO anon, authenticated;
GRANT ALL ON public.waitlist TO service_role;

ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;




DROP POLICY IF EXISTS "Anyone can join the waitlist" ON public.waitlist;
CREATE POLICY "Anyone can join the waitlist" ON public.waitlist
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(trim(first_name)) BETWEEN 1 AND 100
  AND length(trim(last_name)) BETWEEN 1 AND 100
  AND length(trim(email)) BETWEEN 3 AND 255
  AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
);



ALTER TABLE public.waitlist
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS early_tester boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS demo_requested boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS demo_requested_at timestamptz,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'waitlist',
  ADD COLUMN IF NOT EXISTS joined_at timestamptz NOT NULL DEFAULT now();


CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TABLE public.user_roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, role public.app_role NOT NULL, UNIQUE(user_id,role));
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read their own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id=(select auth.uid()));
CREATE FUNCTION public.has_role(_user_id uuid,_role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) TO authenticated,service_role;
ALTER TABLE public.waitlist ADD COLUMN referral_code uuid NOT NULL DEFAULT gen_random_uuid(), ADD COLUMN referred_by uuid REFERENCES public.waitlist(id), ADD COLUMN referral_channel text NOT NULL DEFAULT 'direct', ADD COLUMN confirmation_token uuid NOT NULL DEFAULT gen_random_uuid();
CREATE UNIQUE INDEX waitlist_referral_code_idx ON public.waitlist(referral_code);
CREATE INDEX waitlist_referred_by_idx ON public.waitlist(referred_by);
CREATE INDEX waitlist_joined_id_idx ON public.waitlist(joined_at DESC,id DESC);
CREATE INDEX waitlist_channel_idx ON public.waitlist(referral_channel);
GRANT SELECT ON public.waitlist TO authenticated;
CREATE POLICY "Admins read waitlist" ON public.waitlist FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')));
CREATE TABLE public.referral_shares (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), waitlist_id uuid NOT NULL REFERENCES public.waitlist(id), channel text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX referral_shares_waitlist_idx ON public.referral_shares(waitlist_id);
GRANT SELECT ON public.referral_shares TO authenticated;
GRANT ALL ON public.referral_shares TO service_role;
ALTER TABLE public.referral_shares ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read shares" ON public.referral_shares FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')));
CREATE FUNCTION public.waitlist_summary() RETURNS jsonb LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public AS $$ SELECT jsonb_build_object('total',(SELECT count(*) FROM public.waitlist),'early_testers',(SELECT count(*) FROM public.waitlist WHERE early_tester),'demo_requests',(SELECT count(*) FROM public.waitlist WHERE demo_requested),'channels',(SELECT coalesce(jsonb_agg(t),'[]'::jsonb) FROM (SELECT referral_channel AS channel,count(*) AS signups,count(*) FILTER (WHERE referred_by IS NOT NULL) AS referred_signups FROM public.waitlist GROUP BY referral_channel ORDER BY count(*) DESC) t),'shares',(SELECT coalesce(jsonb_agg(s),'[]'::jsonb) FROM (SELECT channel,count(*) AS shares FROM public.referral_shares GROUP BY channel) s)) $$;
REVOKE EXECUTE ON FUNCTION public.waitlist_summary() FROM public,anon;
GRANT EXECUTE ON FUNCTION public.waitlist_summary() TO authenticated;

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

CREATE TABLE public.dashboard_viewers (email text PRIMARY KEY CHECK (email = lower(trim(email)) AND length(email) <= 255 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'), invited_by uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, DELETE ON public.dashboard_viewers TO authenticated;
GRANT ALL ON public.dashboard_viewers TO service_role;
ALTER TABLE public.dashboard_viewers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins list viewers" ON public.dashboard_viewers FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins add viewers" ON public.dashboard_viewers FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin') AND invited_by = auth.uid());
CREATE POLICY "Admins remove viewers" ON public.dashboard_viewers FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE FUNCTION public.can_view_dashboard() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT auth.uid() IS NOT NULL AND (public.has_role(auth.uid(),'admin') OR EXISTS (SELECT 1 FROM public.dashboard_viewers WHERE email = lower(auth.jwt()->>'email'))) $$;
REVOKE ALL ON FUNCTION public.can_view_dashboard() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_view_dashboard() TO authenticated, service_role;
CREATE POLICY "Invited viewers read waitlist" ON public.waitlist FOR SELECT TO authenticated USING ((SELECT public.can_view_dashboard()));
CREATE POLICY "Invited viewers read shares" ON public.referral_shares FOR SELECT TO authenticated USING ((SELECT public.can_view_dashboard()));
CREATE POLICY "Invited viewers read weekly reports" ON public.waitlist_weekly_reports FOR SELECT TO authenticated USING ((SELECT public.can_view_dashboard()));

ALTER POLICY "Admins list viewers" ON public.dashboard_viewers USING ((SELECT public.has_role((SELECT auth.uid()),'admin')));
ALTER POLICY "Admins add viewers" ON public.dashboard_viewers WITH CHECK ((SELECT public.has_role((SELECT auth.uid()),'admin')) AND invited_by = (SELECT auth.uid()));
ALTER POLICY "Admins remove viewers" ON public.dashboard_viewers USING ((SELECT public.has_role((SELECT auth.uid()),'admin')));
ALTER POLICY "Admins read waitlist" ON public.waitlist USING ((SELECT public.can_view_dashboard()));
DROP POLICY "Invited viewers read waitlist" ON public.waitlist;
ALTER POLICY "Admins read shares" ON public.referral_shares USING ((SELECT public.can_view_dashboard()));
DROP POLICY "Invited viewers read shares" ON public.referral_shares;
ALTER POLICY "Admins read weekly reports" ON public.waitlist_weekly_reports USING ((SELECT public.can_view_dashboard()));
DROP POLICY "Invited viewers read weekly reports" ON public.waitlist_weekly_reports;

CREATE OR REPLACE FUNCTION public.is_waitlist_owner()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT auth.uid() IS NOT NULL AND lower(auth.jwt()->>'email') = 'clearimageconcept@gmail.com' AND public.has_role(auth.uid(), 'admin'::public.app_role) $$;
REVOKE ALL ON FUNCTION public.is_waitlist_owner() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_waitlist_owner() TO authenticated, service_role;

ALTER POLICY "Admins read waitlist" ON public.waitlist USING ((SELECT public.is_waitlist_owner()));
ALTER POLICY "Admins read shares" ON public.referral_shares USING ((SELECT public.is_waitlist_owner()));

CREATE OR REPLACE FUNCTION public.waitlist_overview()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT public.can_view_dashboard() THEN
    RAISE EXCEPTION 'Dashboard access required' USING ERRCODE = '42501';
  END IF;
  RETURN (SELECT jsonb_build_object(
    'total', count(*),
    'early_testers', count(*) FILTER (WHERE early_tester),
    'demo_requests', count(*) FILTER (WHERE demo_requested),
    'last_7_days', count(*) FILTER (WHERE joined_at >= now() - interval '7 days' AND joined_at <= now()),
    'last_30_days', count(*) FILTER (WHERE joined_at >= now() - interval '30 days' AND joined_at <= now()),
    'as_of', now()
  ) FROM public.waitlist);
END;
$$;
REVOKE ALL ON FUNCTION public.waitlist_overview() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.waitlist_overview() TO authenticated;
COMMENT ON FUNCTION public.waitlist_overview() IS 'Authorized aggregate-only dashboard overview; deliberately omits signup fields and referral breakdowns.';

REVOKE SELECT ON public.waitlist_weekly_reports FROM authenticated;
GRANT SELECT (week_start, week_end, status, summary, model, generated_at, created_at) ON public.waitlist_weekly_reports TO authenticated;
CREATE OR REPLACE FUNCTION public.dashboard_weekly_reports()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT public.can_view_dashboard() THEN
    RAISE EXCEPTION 'Dashboard access required' USING ERRCODE = '42501';
  END IF;
  RETURN (SELECT coalesce(jsonb_agg(to_jsonb(r) ORDER BY r.week_start DESC), '[]'::jsonb) FROM (
    SELECT week_start, week_end, status, summary, generated_at, model,
      jsonb_build_object('new_signups', metrics->'new_signups', 'new_early_testers', metrics->'new_early_testers', 'demo_requests_this_week', metrics->'demo_requests_this_week') AS metrics
    FROM public.waitlist_weekly_reports ORDER BY week_start DESC LIMIT 12
  ) r);
END;
$$;
REVOKE ALL ON FUNCTION public.dashboard_weekly_reports() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.dashboard_weekly_reports() TO authenticated;

-- Assign the approved owner's role only if their verified account already exists.
-- If not, sign in first and run this statement again through the SQL Editor.
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::public.app_role FROM auth.users
WHERE lower(email) = 'clearimageconcept@gmail.com' AND email_confirmed_at IS NOT NULL
ON CONFLICT (user_id, role) DO NOTHING;
COMMIT;
