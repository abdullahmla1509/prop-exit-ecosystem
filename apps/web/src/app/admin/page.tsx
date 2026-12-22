import Link from "next/link";
import { workspaceFetch } from "@/lib/staff-session";

export default async function AdminOverview() {
  const response = await workspaceFetch("/admin/summary");
  if (!response.ok) throw new Error("The admin overview is unavailable.");
  const summary = await response.json() as {
    total: number; newCount: number; urgentCount: number; unassignedCount: number; inReviewCount: number;
  };
  return (
    <>
      <div className="section-heading"><div><span className="eyebrow">Overview</span><h1>Consultation dashboard</h1></div></div>
      <div className="summary-grid">
        <Link className="summary-card" href="/admin/consultations?status=received"><span>New enquiries</span><strong>{summary.newCount}</strong></Link>
        <Link className="summary-card summary-card--urgent" href="/admin/consultations?priority=urgent"><span>Urgent</span><strong>{summary.urgentCount}</strong></Link>
        <Link className="summary-card" href="/admin/consultations?unassigned=true"><span>Unassigned</span><strong>{summary.unassignedCount}</strong></Link>
        <Link className="summary-card" href="/admin/consultations?status=in-review"><span>In review</span><strong>{summary.inReviewCount}</strong></Link>
      </div>
      <div className="dashboard-actions">
        <Link className="button button--primary" href="/admin/consultations">Open consultation queue</Link>
        <Link className="button button--nav" href="/admin/users">Manage accounts</Link>
      </div>
    </>
  );
}
