import { expect, test } from "bun:test";
import { dashboardOverviewSchema, weeklyOverviewSchema } from "./dashboard-overview.ts";
import { assertAdminRole } from "./admin-access.ts";

test("overview returns 7-day and 30-day totals without signup or referral details", () => {
  const overview = dashboardOverviewSchema.parse({ total: 50, early_testers: 10, demo_requests: 4, last_7_days: 7, last_30_days: 30, as_of: "2026-12-24T05:31:00Z", rows: [{ email: "private@example.com" }], channels: [{ channel: "email", signups: 5 }] });
  expect(overview.last_7_days).toBe(7);
  expect(overview.last_30_days).toBe(30);
  expect(overview).not.toHaveProperty("rows");
  expect(overview).not.toHaveProperty("channels");
});

test("weekly report response strips referral breakdowns while preserving viewer totals", () => {
  expect(weeklyOverviewSchema.parse({ new_signups: 8, new_early_testers: 3, demo_requests_this_week: 2, channels: [{ channel: "linkedin", signups: 8 }] })).toEqual({ new_signups: 8, new_early_testers: 3, demo_requests_this_week: 2 });
});

test("owner-only detail reads and actions reject viewer or failed owner checks", () => {
  expect(() => assertAdminRole(true, null)).not.toThrow();
  expect(() => assertAdminRole(false, null)).toThrow("Admin access required.");
  expect(() => assertAdminRole(null, null)).toThrow("Admin access required.");
  expect(() => assertAdminRole(true, new Error("Owner verification failed"))).toThrow("Admin access required.");
});