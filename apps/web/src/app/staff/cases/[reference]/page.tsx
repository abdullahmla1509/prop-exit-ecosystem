import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceLabels, type TriageCase } from "@propexit/contracts";
import { ArrowLeft } from "lucide-react";
import { staffFetch } from "@/lib/staff-session";
import { ConversionForm, TriageForm } from "@/components/staff-forms";
import { statusLabels } from "@/lib/staff-labels";

export default async function CasePage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  if (!/^PX-[A-F0-9]{20}$/.test(reference)) notFound();
  const response = await staffFetch("/cases/" + reference);
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error("Unable to load the case.");
  const item = await response.json() as TriageCase;
  const conversionResponse = await staffFetch("/cases/" + reference + "/conversion");
  const conversion = conversionResponse.ok ? await conversionResponse.json() : null;
  const details = [
    ["Email", item.email], ["Phone", item.phone], ["Property or area", item.property],
    ["Property stage", item.propertyStage], ["Transaction stage", item.transactionStage],
    ["Client-reported deadline", item.deadline], ["Payment status", item.paymentStatus],
    ["Client-reported instalment date", item.instalmentDate], ["Formal notice", item.noticeReceived],
    ["Client-reported notice deadline", item.noticeDeadline], ["Assigned to", item.assignee],
  ].filter(([, value]) => value);

  return (
    <>
      <Link className="text-link" href="/staff/consultations"><ArrowLeft size={16} /> Back to triage</Link>
      <div className="section-heading">
        <div><span className="eyebrow">{item.reference}</span><h1>{item.fullName}</h1><p>{serviceLabels[item.service]} · {statusLabels[item.status]}</p></div>
        <span className={"badge" + (item.priority === "urgent" ? " badge--urgent" : "")}>{item.priority === "urgent" ? "Urgent" : "Routine"}</span>
      </div>
      {item.priorityReason && <p className="notice">{item.priorityReason}. Verify the source and deadline during review.</p>}
      <div className="reading-grid">
        <section className="form-card"><h2>Request details</h2>
          <dl className="case-fields">{details.map(([label, value]) =>
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          )}</dl>
          {item.summary && <><h3>Client summary</h3><p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{item.summary}</p></>}
        </section>
        <TriageForm item={item} />
        {conversion && <ConversionForm item={item} conversion={conversion} role="staff" />}
      </div>
    </>
  );
}
