import type { UserRole } from "@/lib/rbac/permissions";

export function canAccess(
  role: UserRole | null | undefined,
  allowedRoles: UserRole[],
) {
  if (!role) {
    return false;
  }

  return allowedRoles.includes(role);
}
