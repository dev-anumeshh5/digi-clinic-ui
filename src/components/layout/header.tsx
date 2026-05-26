"use client";

import { useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Badge,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
} from "lucide-react";
import { clsx } from "clsx";
import { logout } from "@/features/auth/auth.slice";
import { AUTH_LOGIN_PATH } from "@/features/auth/services/auth.constants";
import { useAppDispatch } from "@/hooks/store-hooks";
import { roleLabels, type UserRole } from "@/lib/rbac/permissions";

type HeaderProps = {
  collapsed: boolean;
  userName?: string;
  role?: UserRole | null;
  onToggleSidebar: () => void;
  onOpenMobileSidebar: () => void;
};

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/patients": "Patients",
  "/appointments": "Appointments",
  "/follow-ups": "Follow-ups",
  "/appointment-history": "Appointment History",
  "/patient-history": "Patient History",
  "/reports": "Reports",
  "/diagnosis": "Diagnosis",
  "/prescriptions": "Prescriptions",
  "/clinics": "Clinics",
  "/employees": "Employees",
  "/profile": "Profile",
  "/settings": "Settings",
};

export function Header({
  collapsed,
  userName,
  role,
  onToggleSidebar,
  onOpenMobileSidebar,
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const title = useMemo(() => {
    const match = Object.entries(pageTitles).find(
      ([href]) => pathname === href || pathname.startsWith(`${href}/`),
    );

    return match?.[1] ?? "Digi Clinic";
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-slate-600 transition hover:bg-surface-muted lg:hidden"
          onClick={onOpenMobileSidebar}
          aria-label="Open sidebar"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="hidden h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-slate-600 transition hover:bg-surface-muted lg:inline-flex"
          onClick={onToggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeftOpen size={20} aria-hidden="true" />
          ) : (
            <PanelLeftClose size={20} aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          <p className="hidden text-xs font-medium text-slate-500 sm:block">
            Homeopathy clinic workspace
          </p>
        </div>

        <div className="ml-auto hidden min-w-[220px] max-w-md flex-1 items-center rounded-md border border-border bg-background px-3 md:flex">
          <Search size={18} className="text-slate-400" aria-hidden="true" />
          <input
            className="h-10 min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-slate-400"
            placeholder="Search patients"
            type="search"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <span
            className={clsx(
              "hidden h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-semibold text-slate-600 sm:inline-flex",
            )}
          >
            <Badge size={16} aria-hidden="true" />
            {role ? roleLabels[role] : "Role"}
          </span>

          <button
            type="button"
            className="h-9 rounded-md border border-border bg-surface px-3 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
            onClick={() => {
              dispatch(logout());
              router.replace(AUTH_LOGIN_PATH);
            }}
          >
            Logout
          </button>

          <div className="hidden min-w-0 sm:block">
            <p className="max-w-[140px] truncate text-sm font-semibold text-foreground">
              {userName ?? "Clinic User"}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
