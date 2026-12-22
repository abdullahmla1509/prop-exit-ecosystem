import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard-layout";
import { getWorkspaceIdentity } from "@/lib/staff-session";

export const metadata: Metadata = { title: "Staff Workspace", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  const identity = await getWorkspaceIdentity();
  if (!identity) return <>{children}</>;
  return <DashboardLayout identity={identity} role={identity?.role ?? "staff"} title={identity?.role === "admin" ? "Staff Oversight" : "Staff Workspace"}>{children}</DashboardLayout>;
}
