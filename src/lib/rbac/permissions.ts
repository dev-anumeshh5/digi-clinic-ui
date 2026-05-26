import type { AuthUser } from "@/features/auth/auth.types";

export type UserRole = AuthUser["role"];

export const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  doctor: "Doctor",
  nurse: "Nurse",
  receptionist: "Receptionist",
  billing: "Billing",
};

export const clinicalRoles: UserRole[] = ["admin", "doctor"];
export const operationsRoles: UserRole[] = ["admin", "doctor", "receptionist"];
