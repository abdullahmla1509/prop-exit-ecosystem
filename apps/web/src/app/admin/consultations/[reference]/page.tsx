import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { TriageCase } from "@propexit/contracts";
import { workspaceFetch } from "@/lib/staff-session";
import { AdminTriageForm, ConversionForm } from "@/components/staff-forms";
import { statusLabels } from "@/lib/staff-labels";

export default async function AdminCaseDetail({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  const [caseResponse, usersResponse, conversionResponse] = await Promise.all([
    workspaceFetch("/admin/cases/" + reference),
    workspaceFetch("/admin/users"),
    workspaceFetch("/admin/consultations/" + reference + "/conversion"),
  ]);
  if (caseResponse.status === 404) return <div className="form-card"><h1>Case not found</h1><Link className="text-link" href="/admin/consultations">Back to queue</Link></div>;
  if (!caseResponse.ok || !usersResponse.ok) throw new Error("The case is unavailable.");
  const item = await caseResponse.json() as TriageCase;
  const users = await usersResponse.json() as Array<{ id: number; fullName: string; role: string; active: boolean }>;
  const conversion = conversionResponse.ok ? await conversionResponse.json() : null;
  return (
    <>
      <Link className="text-link" href="/admin/consultations"><ArrowLeft size={16} /> Back to consultation queue</Link>
      <div className="section-heading" style={{ marginTop: "1rem" }}><div><span className="eyebrow">{item.reference}</span><h1>{item.fullName}</h1></div></div>
      <div className="reading-grid">
        <dl className="form-card case-fields">
          <div><dt>Status</dt><dd>{statusLabels[item.status]}</dd></div>
          <div><dt>Priority</dt><dd>{item.priority}</dd></div>
          <div><dt>Assignee</dt><dd>{item.assignee || "Unassigned"}</dd></div>
          <div><dt>Email</dt><dd>{item.email}</dd></div>
          <div><dt>Phone</dt><dd>{item.phone || "Not provided"}</dd></div>
          <div><dt>Deadline</dt><dd>{item.deadline || "Not provided"}</dd></div>
        </dl>
        <AdminTriageForm item={item} users={users} />
        {conversion && <ConversionForm item={item} conversion={conversion} role="admin" />}
      </div>
      {item.summary && <div className="form-card" style={{ marginTop: "1rem" }}><h2>Consultation summary</h2><p>{item.summary}</p></div>}
    </>
  );
}
