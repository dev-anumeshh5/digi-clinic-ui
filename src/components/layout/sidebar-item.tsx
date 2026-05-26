"use client";

import Link from "next/link";
import { clsx } from "clsx";
import type { NavigationItem } from "@/config/navigation.config";

type SidebarItemProps = {
  item: NavigationItem;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
};

export function SidebarItem({
  item,
  active,
  collapsed,
  onNavigate,
}: SidebarItemProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      className={clsx(
        "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
        active
          ? "bg-primary text-primary-contrast shadow-sm"
          : "text-slate-600 hover:bg-surface-muted hover:text-foreground",
        collapsed && "justify-center px-0",
      )}
    >
      <Icon size={20} aria-hidden="true" className="shrink-0" />
      {!collapsed ? <span className="truncate">{item.label}</span> : null}
    </Link>
  );
}
