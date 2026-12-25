import { z } from "zod";

export const dashboardOverviewSchema = z.object({
  total: z.number().int().nonnegative(),
  early_testers: z.number().int().nonnegative(),
  demo_requests: z.number().int().nonnegative(),
  last_7_days: z.number().int().nonnegative(),
  last_30_days: z.number().int().nonnegative(),
  as_of: z.string().datetime({ offset: true }),
});

export const weeklyOverviewSchema = z.object({
  new_signups: z.number().int().nonnegative(),
  new_early_testers: z.number().int().nonnegative(),
  demo_requests_this_week: z.number().int().nonnegative(),
});

export const dashboardReportsSchema = z.array(z.object({
  week_start: z.string(),
  week_end: z.string(),
  status: z.string(),
  summary: z.string().nullable(),
  generated_at: z.string().nullable(),
  model: z.string(),
  metrics: weeklyOverviewSchema,
}));