import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard-layout";
import { requireRole } from "@/lib/staff-session";

export const metadata: Metadata = { title: "PropExit Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const identity=await requireRole("admin");
  return <DashboardLayout identity={identity} role="admin" title="Administration">{children}</DashboardLayout>;
}
