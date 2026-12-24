export function assertAdminRole(role: boolean | null, error: unknown) {
  if (error || role !== true) throw new Error("Admin access required.");
}