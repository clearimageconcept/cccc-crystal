import { expect, test } from "bun:test";
import { completedWeek, weeklyMetricsSchema, weeklyPrompt } from "./weekly-summary.ts";

test("weekly report covers the last completed Monday-to-Sunday UTC week", () => {
  expect(completedWeek(new Date("2026-12-24T03:22:00Z"))).toEqual({ start: "2026-12-14T00:00:00.000Z", end: "2026-12-21T00:00:00.000Z" });
  expect(completedWeek(new Date("2026-12-21T00:00:00Z"))).toEqual({ start: "2026-12-14T00:00:00.000Z", end: "2026-12-21T00:00:00.000Z" });
  expect(completedWeek(new Date("2027-01-04T09:00:00Z"))).toEqual({ start: "2026-12-28T00:00:00.000Z", end: "2027-01-04T00:00:00.000Z" });
});

test("AI input retains only aggregate totals and never contact details", () => {
  const metrics = weeklyMetricsSchema.parse({ new_signups: 12, new_early_testers: 7, new_signup_demo_requests: 3, demo_requests_this_week: 5, previous_week_signups: 0, channels: [{ channel: "linkedin", signups: 4 }], email: "private@example.com", phone: "+1234567890" });
  const prompt = weeklyPrompt(metrics, "2026-12-14", "2026-12-21");
  expect(prompt).toContain('"new_early_testers":7');
  expect(prompt).toContain('"demo_requests_this_week":5');
  expect(prompt).toContain("not an accepted invitation");
  expect(prompt).not.toContain("private@example.com");
  expect(prompt).not.toContain("+1234567890");
});