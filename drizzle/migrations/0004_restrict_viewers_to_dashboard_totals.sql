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