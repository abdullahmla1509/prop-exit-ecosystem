import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStatuses, priorities, queueQuerySchema, serviceIds, serviceLabels, type TriageQueue } from "@propexit/contracts";
import { staffFetch } from "@/lib/staff-session";
import { statusLabels } from "@/lib/staff-labels";

export default async function Queue({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const input = await searchParams;
  const filter = queueQuerySchema.parse({
    q:typeof input.q==="string"?input.q.trim().slice(0,100):undefined,
    service: serviceIds.find(value => value === input.service),
    status: caseStatuses.find(value => value === input.status),
    priority: priorities.find(value => value === input.priority),
    page: /^\d{1,4}$/.test(String(input.page)) ? Math.max(1, Number(input.page)) : 1,
  });
  function query(page: number) {
    const params = new URLSearchParams({ page: String(page) });
    if(filter.q)params.set("q",filter.q);
    if (filter.service) params.set("service", filter.service);
    if (filter.status) params.set("status", filter.status);
    if (filter.priority) params.set("priority", filter.priority);
    return params.toString();
  }
  const [response, summaryResponse] = await Promise.all([
    staffFetch("/cases?" + query(filter.page)),
    staffFetch("/summary"),
  ]);
  if (!response.ok || !summaryResponse.ok) throw new Error("The triage queue is temporarily unavailable.");
  const queue = await response.json() as TriageQueue;
  const summary = await summaryResponse.json() as { total: number; newCount: number; urgentCount: number; inReviewCount: number };
  const pageCount = Math.max(1, Math.ceil(queue.total / queue.pageSize));

  return (
    <>
      <div className="section-heading">
        <div><span className="eyebrow">My workspace</span><h1>Consultations</h1><p>Review assigned enquiries and update the next action.</p></div>
      </div>
      <div className="summary-grid">
        <div className="summary-card"><span>Assigned consultations</span><strong>{summary.total}</strong></div>
        <div className="summary-card"><span>New</span><strong>{summary.newCount}</strong></div>
        <div className="summary-card summary-card--urgent"><span>Urgent</span><strong>{summary.urgentCount}</strong></div>
        <div className="summary-card"><span>In review</span><strong>{summary.inReviewCount}</strong></div>
      </div>
      <form action="/staff/consultations" className="queue-filters">
 <label className="field">Search<input name="q" maxLength={100} defaultValue={filter.q}/></label>
        <label className="field">Service<select name="service" defaultValue={filter.service ?? ""}><option value="">All services</option>
          {serviceIds.map(id => <option key={id} value={id}>{serviceLabels[id]}</option>)}</select></label>
        <label className="field">Status<select name="status" defaultValue={filter.status ?? ""}><option value="">All statuses</option>
          {caseStatuses.map(status => <option key={status} value={status}>{statusLabels[status]}</option>)}</select></label>
        <label className="field">Priority<select name="priority" defaultValue={filter.priority ?? ""}><option value="">All priorities</option>
          <option value="urgent">Urgent</option><option value="routine">Routine</option></select></label>
        <button className="button button--nav">Apply filters</button>
      </form>
      <p className="helper">{queue.total} {queue.total === 1 ? "case" : "cases"}</p>
      <div className="queue-list">
        {queue.cases.map(item => (
          <Link className="queue-card" key={item.reference} href={"/staff/cases/" + item.reference}>
            <div><strong>{item.fullName}</strong><p>{item.reference}</p></div>
            <div><strong>{serviceLabels[item.service]}</strong><p>{statusLabels[item.status]}</p></div>
            <span className={"badge" + (item.priority === "urgent" ? " badge--urgent" : "")}>{item.priority === "urgent" ? "Urgent" : "Routine"}</span>
            <ArrowUpRight size={18} />
          </Link>
        ))}
        {!queue.cases.length && <div className="form-card"><h2>No requests to review</h2><p>New submissions appear here. Clear filters to see the full queue.</p></div>}
      </div>
      {pageCount > 1 && <nav className="form-actions" aria-label="Queue pages">
        {filter.page > 1 && <Link className="button button--nav" href={"/staff/consultations?" + query(filter.page - 1)}>Previous page</Link>}
        {filter.page < pageCount && <Link className="button button--nav" href={"/staff/consultations?" + query(filter.page + 1)}>Next page</Link>}
      </nav>}
    </>
  );
}
