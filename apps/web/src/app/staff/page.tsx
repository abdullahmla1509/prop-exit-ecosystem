import Link from "next/link";
import { staffFetch, workspaceFetch } from "@/lib/staff-session";

export default async function Dashboard() {
  const [summary, cases] = await Promise.all([
    staffFetch("/summary"),
    workspaceFetch("/cases"),
  ]);
  if (!summary.ok || !cases.ok) throw Error("Dashboard unavailable");
  const counts = await summary.json();
  return (
    <>
      <div className="section-heading">
        <div>
          <span className="eyebrow">Assigned work</span>
          <h1>Dashboard</h1>
        </div>
      </div>
      <div className="summary-grid">
        <Link href="/staff/consultations" className="summary-card">
          <span>Consultations</span>
          <strong>{counts.total}</strong>
        </Link>
        <Link
          href="/staff/consultations?status=received"
          className="summary-card"
        >
          <span>New</span>
          <strong>{counts.newCount}</strong>
        </Link>
        <Link
          href="/staff/consultations?priority=urgent"
          className="summary-card summary-card--urgent"
        >
          <span>Urgent</span>
          <strong>{counts.urgentCount}</strong>
        </Link>
        <Link
          href="/staff/consultations?status=in-review"
          className="summary-card"
        >
          <span>In review</span>
          <strong>{counts.inReviewCount}</strong>
        </Link>
        <Link href="/staff/cases-list" className="summary-card">
          <span>Workspace cases</span>
          <strong>{(await cases.json()).length}</strong>
        </Link>
      </div>
    </>
  );
}
