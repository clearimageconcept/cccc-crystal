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