"use client";

import { useState, type ReactNode } from "react";
import { clsx } from "clsx";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { useAppSelector } from "@/hooks/store-hooks";

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="min-h-dvh bg-background">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        role={user?.role}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={clsx(
          "min-h-dvh transition-[margin] duration-200",
          collapsed ? "lg:ml-[76px]" : "lg:ml-[264px]",
        )}
      >
        <Header
          collapsed={collapsed}
          role={user?.role}
          userName={user?.name}
          onToggleSidebar={() => setCollapsed((current) => !current)}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />

        {children}
      </div>
    </div>
  );
}
