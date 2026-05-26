import {
  Activity,
  Building2,
  CalendarDays,
  ClipboardList,
  FileText,
  HeartPulse,
  LayoutDashboard,
  Pill,
  Settings,
  Stethoscope,
  UserCog,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { UserRole } from "@/lib/rbac/permissions";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: UserRole[];
};

export type NavigationSection = {
  label: string;
  items: NavigationItem[];
};

const doctorOnly: UserRole[] = ["admin", "doctor"];
const clinicOps: UserRole[] = ["admin", "doctor", "receptionist"];
const allClinicRoles: UserRole[] = [
  "admin",
  "doctor",
  "nurse",
  "receptionist",
  "billing",
];

export const navigationSections: NavigationSection[] = [
  {
    label: "Main",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        roles: clinicOps,
      },
      {
        label: "Patients",
        href: "/patients",
        icon: UsersRound,
        roles: clinicOps,
      },
      {
        label: "Appointments",
        href: "/appointments",
        icon: CalendarDays,
        roles: clinicOps,
      },
      {
        label: "Follow-ups",
        href: "/follow-ups",
        icon: Activity,
        roles: clinicOps,
      },
      {
        label: "Appointment History",
        href: "/appointment-history",
        icon: ClipboardList,
        roles: ["admin", "doctor", "receptionist"],
      },
    ],
  },
  {
    label: "Clinical",
    items: [
      {
        label: "Patient History",
        href: "/patient-history",
        icon: HeartPulse,
        roles: doctorOnly,
      },
      {
        label: "Reports",
        href: "/reports",
        icon: FileText,
        roles: doctorOnly,
      },
      {
        label: "Diagnosis",
        href: "/diagnosis",
        icon: Stethoscope,
        roles: doctorOnly,
      },
      {
        label: "Prescriptions",
        href: "/prescriptions",
        icon: Pill,
        roles: doctorOnly,
      },
    ],
  },
  {
    label: "Administration",
    items: [
      {
        label: "Clinics",
        href: "/clinics",
        icon: Building2,
        roles: doctorOnly,
      },
      {
        label: "Employees",
        href: "/employees",
        icon: UserCog,
        roles: doctorOnly,
      },
    ],
  },
  {
    label: "Account",
    items: [
      {
        label: "Profile",
        href: "/profile",
        icon: UserRound,
        roles: allClinicRoles,
      },
      {
        label: "Settings",
        href: "/settings",
        icon: Settings,
        roles: allClinicRoles,
      },
    ],
  },
];
