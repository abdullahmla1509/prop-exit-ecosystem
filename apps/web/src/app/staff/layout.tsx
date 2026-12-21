import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/brand";

export const metadata: Metadata = { title: "Staff Workspace", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="staff-header"><div className="shell"><Wordmark /><Link href="/staff" className="text-link">Staff workspace</Link></div></header>
      <main id="main" className="staff-main section"><div className="shell">{children}</div></main>
    </>
  );
}
