import { expect, test } from "bun:test";
import { assertAdminRole } from "./admin-access.ts";

test("only a confirmed admin can review signups", () => {
  expect(() => assertAdminRole(true, null)).not.toThrow();
  expect(() => assertAdminRole(false, null)).toThrow("Admin access required.");
  expect(() => assertAdminRole(null, null)).toThrow("Admin access required.");
  expect(() => assertAdminRole(true, new Error("Role lookup failed"))).toThrow("Admin access required.");
});