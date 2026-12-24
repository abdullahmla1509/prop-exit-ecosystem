import Link from "next/link";
import { signOut } from "@/app/staff/actions";
import {
  BookOpen,
  Newspaper,
  ScrollText,
  LayoutDashboard,
  LogOut,
  MessagesSquare,
  Users,
} from "lucide-react";
import { FolderKanban } from "lucide-react";

type Identity = { name: string; email: string; role: "admin" | "staff" } | null;

export async function DashboardLayout({
  identity,
  role,
  title,
  children,
}: {
  identity: Identity;
  role: "admin" | "staff";
  title: string;
  children: React.ReactNode;
}) {
  const admin = role === "admin";
  const links = admin
    ? [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
        {
          href: "/admin/consultations",
          label: "Consultations",
          icon: MessagesSquare,
        },
        { href: "/admin/cases", label: "Workspace", icon: FolderKanban },
        { href: "/admin/guides", label: "Guides", icon: BookOpen },
        { href: "/admin/articles", label: "Articles", icon: Newspaper },
        { href: "/admin/users", label: "Users", icon: Users },
        { href: "/admin/audit", label: "Audit", icon: ScrollText },
      ]
    : [
        {
          href: "/staff/consultations",
          label: "Consultations",
          icon: MessagesSquare,
        },
        { href: "/staff/cases-list", label: "Workspace", icon: FolderKanban },
        { href: "/staff", label: "Dashboard", icon: LayoutDashboard },
      ];
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link
          className="dashboard-brand"
          href={admin ? "/admin" : "/staff"}
          aria-label="PropExit dashboard"
        >
          <span className="dashboard-brand-mark">P</span>
          <span>PropExit</span>
        </Link>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {links.map(({ href, label, icon: Icon }) => (
            <a href={href} key={label}>
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="dashboard-account">
          <div className="dashboard-avatar">
            {identity?.name?.slice(0, 1).toUpperCase() || "P"}
          </div>
          <div>
            <strong>{identity?.name || "PropExit account"}</strong>
            <span>{identity?.email}</span>
          </div>
          <form action={signOut}>
            <button aria-label="Sign out" title="Sign out">
              <LogOut size={17} />
            </button>
          </form>
        </div>
      </aside>
      <div className="dashboard-main">
        <header className="dashboard-header">
          <details className="dashboard-mobile-menu">
            <summary aria-label="Open dashboard menu">Menu</summary>
            <nav>
              {links.map(({ href, label, icon: Icon }) => (
                <a href={href} key={label}>
                  <Icon size={18} />
                  {label}
                </a>
              ))}
              <form action={signOut}>
                <button>Sign out</button>
              </form>
            </nav>
          </details>
          <div>
            <span>PropExit {admin ? "Admin" : "Staff"}</span>
            <strong>{title}</strong>
          </div>
        </header>
        <main id="main" className="dashboard-content">
          {children}
        </main>
      </div>
    </div>
  );
}
