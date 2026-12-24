export function assertAdminRole(role: boolean | null, error: unknown) {
  if (error || role !== true) throw new Error("Admin access required.");
}
export function assertDashboardAccess(allowed: boolean | null, error: unknown) {
  if (error || allowed !== true) throw new Error("Dashboard access required.");
}
