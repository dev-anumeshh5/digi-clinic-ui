import { DashboardShell } from "@/features/dashboard/components/dashboard-shell";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return <DashboardShell />;
}
