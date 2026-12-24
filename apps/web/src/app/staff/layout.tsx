import {redirect} from "next/navigation"
import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard-layout";
import { getWorkspaceIdentity } from "@/lib/staff-session";

export const metadata: Metadata = { title: "Staff Workspace", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  const identity = await getWorkspaceIdentity();
  if (!identity) return <>{children}</>;
  if(identity.role==="admin")redirect("/admin")
  return <DashboardLayout identity={identity} role="staff" title="Staff Workspace">{children}</DashboardLayout>;
}
