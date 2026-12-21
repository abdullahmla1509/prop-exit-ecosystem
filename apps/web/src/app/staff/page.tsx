import Link from "next/link";
import { ArrowUpRight, LogOut } from "lucide-react";
import { caseStatuses, priorities, queueQuerySchema, serviceIds, serviceLabels, type TriageQueue } from "@propexit/contracts";
import { staffFetch } from "@/lib/staff-session";
import { statusLabels } from "@/lib/staff-labels";
import { signOut } from "./actions";

export default async function Queue({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const input = await searchParams;
  const filter = queueQuerySchema.parse({
    service: serviceIds.find(value => value === input.service),
    status: caseStatuses.find(value => value === input.status),
    priority: priorities.find(value => value === input.priority),
    page: /^\d{1,4}$/.test(String(input.page)) ? Math.max(1, Number(input.page)) : 1,
  });
  function query(page: number) {
    const params = new URLSearchParams({ page: String(page) });
    if (filter.service) params.set("service", filter.service);
    if (filter.status) params.set("status", filter.status);
    if (filter.priority) params.set("priority", filter.priority);
    return params.toString();
  }
  const response = await staffFetch("/cases?" + query(filter.page));
  if (!response.ok) throw new Error("The triage queue is temporarily unavailable.");
  const queue = await response.json() as TriageQueue;
  const pageCount = Math.max(1, Math.ceil(queue.total / queue.pageSize));

  return (
    <>
      <div className="section-heading">
        <div><span className="eyebrow">Staff workspace</span><h1>Consultation triage</h1><p>Review enquiries, prioritize deadlines and assign the next action.</p></div>
        <form action={signOut}><button className="button button--nav">Sign out <LogOut size={16} /></button></form>
      </div>
      <form action="/staff" className="queue-filters">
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
        {filter.page > 1 && <Link className="button button--nav" href={"/staff?" + query(filter.page - 1)}>Previous page</Link>}
        {filter.page < pageCount && <Link className="button button--nav" href={"/staff?" + query(filter.page + 1)}>Next page</Link>}
      </nav>}
    </>
  );
}
