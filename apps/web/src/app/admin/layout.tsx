import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard-layout";
import { getWorkspaceIdentity } from "@/lib/staff-session";

export const metadata: Metadata = { title: "PropExit Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const identity = await getWorkspaceIdentity();
  if (identity?.role !== "admin") {
    // The API remains the authorization authority; this redirect protects the Next route too.
    const { redirect } = await import("next/navigation");
    redirect("/staff");
  }
  return <DashboardLayout identity={identity} role="admin" title="Administration">{children}</DashboardLayout>;
}
