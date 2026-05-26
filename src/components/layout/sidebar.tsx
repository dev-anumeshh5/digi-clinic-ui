"use client";

import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { HeartPulse } from "lucide-react";
import { navigationSections } from "@/config/navigation.config";
import { canAccess } from "@/lib/rbac/can-access";
import { roleLabels, type UserRole } from "@/lib/rbac/permissions";
import { SidebarItem } from "@/components/layout/sidebar-item";

type SidebarProps = {
  collapsed: boolean;
  mobileOpen?: boolean;
  role: UserRole | null | undefined;
  onCloseMobile?: () => void;
};

export function Sidebar({
  collapsed,
  mobileOpen = false,
  role,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const filteredSections = navigationSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => canAccess(role, item.roles)),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <>
      <div
        className={clsx(
          "fixed inset-0 z-30 bg-slate-950/35 transition lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        className={clsx(
          "fixed bottom-0 left-0 top-0 z-40 flex border-r border-border bg-surface shadow-sm transition-all duration-200",
          collapsed ? "w-[76px]" : "w-[264px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-16 items-center gap-3 border-b border-border px-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-contrast">
              <HeartPulse size={21} aria-hidden="true" />
            </span>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                  Digi Clinic
                </p>
                <p className="truncate text-xs font-medium text-slate-500">
                  {role ? roleLabels[role] : "Clinic user"}
                </p>
              </div>
            ) : null}
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <div className="flex flex-col gap-5">
              {filteredSections.map((section) => (
                <section key={section.label}>
                  {!collapsed ? (
                    <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {section.label}
                    </p>
                  ) : null}
                  <div className="flex flex-col gap-1">
                    {section.items.map((item) => {
                      const active =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                      return (
                        <SidebarItem
                          key={item.href}
                          item={item}
                          active={active}
                          collapsed={collapsed}
                          onNavigate={onCloseMobile}
                        />
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
