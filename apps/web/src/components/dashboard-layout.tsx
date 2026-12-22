import Link from "next/link";
import { signOut } from "@/app/staff/actions";
import { ScrollText, LayoutDashboard, LogOut, MessagesSquare, Globe2, Users, BriefcaseBusiness } from "lucide-react";
import { FolderKanban } from "lucide-react";

type Identity = { name: string; email: string; role: "admin" | "staff" } | null;

export function DashboardLayout({
  identity, role, title, children,
}: { identity: Identity; role: "admin" | "staff"; title: string; children: React.ReactNode }) {
  const admin = role === "admin";
  const links = admin ? [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/consultations", label: "Consultations", icon: MessagesSquare },
    { href: "/admin/cases", label: "Cases", icon: FolderKanban },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/audit", label: "Audit Log", icon: ScrollText },
    { href: "/staff", label: "Staff Workspace", icon: BriefcaseBusiness },
  ] : [
    { href: "/staff", label: "My Dashboard", icon: LayoutDashboard },
    { href: "/staff", label: "My Consultations", icon: MessagesSquare },
    { href: "/staff/cases-list", label: "Cases", icon: FolderKanban },
  ];
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link className="dashboard-brand" href={admin ? "/admin" : "/staff"} aria-label="PropExit dashboard">
          <span className="dashboard-brand-mark">P</span><span>PropExit</span>
        </Link>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {links.map(({ href, label, icon: Icon }) => (
            <Link href={href} key={label}><Icon size={18} /><span>{label}</span></Link>
          ))}
        </nav>
        <nav className="dashboard-nav dashboard-nav--bottom" aria-label="Public link">
          <Link href="/"><Globe2 size={18} /><span>View Public Site</span></Link>
        </nav>
        <div className="dashboard-account">
          <div className="dashboard-avatar">{identity?.name?.slice(0, 1).toUpperCase() || "P"}</div>
          <div><strong>{identity?.name || "PropExit account"}</strong><span>{identity?.email}</span></div>
          <form action={signOut}><button aria-label="Sign out" title="Sign out"><LogOut size={17} /></button></form>
        </div>
      </aside>
      <div className="dashboard-main">
        <header className="dashboard-header">
          <details className="dashboard-mobile-menu">
            <summary aria-label="Open dashboard menu">Menu</summary>
            <nav>
              {links.map(({ href, label, icon: Icon }) => <Link href={href} key={label}><Icon size={18} />{label}</Link>)}
              <Link href="/"><Globe2 size={18} />View Public Site</Link>
            </nav>
          </details>
          <div><span>PropExit {admin ? "Admin" : "Staff"}</span><strong>{title}</strong></div>
        </header>
        <main id="main" className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}
