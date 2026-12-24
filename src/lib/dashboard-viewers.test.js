import { expect, test } from "bun:test";
import { viewerEmailSchema } from "./dashboard-viewers.ts";
import { assertDashboardAccess, assertAdminRole } from "./admin-access.ts";

test("viewer invitations require a valid normalized email", () => {
  expect(viewerEmailSchema.parse({ email: " Colleague@Example.com " }).email).toBe("colleague@example.com");
  expect(viewerEmailSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
});
test("invited viewers may read but cannot perform admin actions", () => {
  expect(() => assertDashboardAccess(true, null)).not.toThrow();
  expect(() => assertAdminRole(false, null)).toThrow("Admin access required.");
});
test("uninvited accounts and failed access checks cannot read", () => {
  expect(() => assertDashboardAccess(false, null)).toThrow();
  expect(() => assertDashboardAccess(null, null)).toThrow();
  expect(() => assertDashboardAccess(true, new Error("lookup failed"))).toThrow();
});
