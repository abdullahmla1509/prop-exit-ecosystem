import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStatuses, priorities, queueQuerySchema, serviceIds, serviceLabels, type TriageQueue } from "@propexit/contracts";
import { adminFetch } from "@/lib/staff-session";
import { statusLabels } from "@/lib/staff-labels";

export default async function AdminConsultations({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const input = await searchParams;
  const filter = queueQuerySchema.parse({
    q:typeof input.q==="string"?input.q.trim().slice(0,100):undefined,
    service: serviceIds.find(v => v === input.service),
    status: caseStatuses.find(v => v === input.status),
    priority: priorities.find(v => v === input.priority),
    assigneeAccountId: /^\d+$/.test(String(input.assigneeAccountId)) ? Number(input.assigneeAccountId) : undefined,
    unassigned: input.unassigned === "true",
    page: /^\d+$/.test(String(input.page)) ? Number(input.page) : 1,
  });
  const params = new URLSearchParams({ page: String(filter.page) });
  if(filter.q)params.set("q",filter.q);
    if (filter.service) params.set("service", filter.service);
  if (filter.status) params.set("status", filter.status);
  if (filter.priority) params.set("priority", filter.priority);
  if (filter.assigneeAccountId) params.set("assigneeAccountId", String(filter.assigneeAccountId));
  if (filter.unassigned) params.set("unassigned", "true");
  const [queueResponse, usersResponse] = await Promise.all([
    adminFetch("/admin/cases?" + params),
    adminFetch("/admin/users"),
  ]);
  if (!queueResponse.ok || !usersResponse.ok) throw new Error("The consultation queue is unavailable.");
  const queue = await queueResponse.json() as TriageQueue;
  const users = await usersResponse.json() as Array<{ id: number; fullName: string; role: string; active: boolean }>;
  function pageUrl(page:number){const url=new URLSearchParams(params);url.set("page",String(page));return "/admin/consultations?"+url}
  return (
    <>
      <div className="section-heading"><div><span className="eyebrow">All enquiries</span><h1>Consultation queue</h1></div></div>
      <form action="/admin/consultations" className="queue-filters">
 <label className="field">Search<input name="q" maxLength={100} defaultValue={filter.q}/></label>
        <label className="field">Service<select name="service" defaultValue={filter.service ?? ""}><option value="">All services</option>{serviceIds.map(id => <option key={id} value={id}>{serviceLabels[id]}</option>)}</select></label>
        <label className="field">Status<select name="status" defaultValue={filter.status ?? ""}><option value="">All statuses</option>{caseStatuses.map(status => <option key={status} value={status}>{statusLabels[status]}</option>)}</select></label>
        <label className="field">Priority<select name="priority" defaultValue={filter.priority ?? ""}><option value="">All priorities</option><option value="urgent">Urgent</option><option value="routine">Routine</option></select></label>
        <label className="field">Assignee<select name="assigneeAccountId" defaultValue={filter.assigneeAccountId ? String(filter.assigneeAccountId) : ""}><option value="">All assignees</option>{users.filter(user => user.active).map(user => <option key={user.id} value={user.id}>{user.fullName}</option>)}</select></label>
        <label className="checkbox"><input type="checkbox" name="unassigned" value="true" defaultChecked={filter.unassigned} /> Unassigned only</label>
        <button className="button button--nav">Apply filters</button>
      </form>
      <p className="helper">{queue.total} {queue.total === 1 ? "case" : "cases"}</p>
      <div className="dashboard-table-card"><table className="dashboard-table">
        <thead><tr><th>Reference</th><th>Client</th><th>Service</th><th>Status</th><th>Priority</th><th>Assignee</th><th></th></tr></thead>
        <tbody>{queue.cases.map(item => <tr key={item.reference}>
          <td>{item.reference}</td><td><strong>{item.fullName}</strong></td><td>{serviceLabels[item.service]}</td>
          <td>{statusLabels[item.status]}</td><td><span className={"badge" + (item.priority === "urgent" ? " badge--urgent" : "")}>{item.priority}</span></td>
          <td>{item.assignee || "Unassigned"}</td>
          <td><Link href={"/admin/consultations/" + item.reference} aria-label={"Open " + item.reference}><ArrowUpRight size={17} /></Link></td>
        </tr>)}</tbody>
      </table></div>
      <nav aria-label="Queue pages">{filter.page>1&&<Link href={pageUrl(filter.page-1)}>Previous page</Link>} {filter.page*queue.pageSize<queue.total&&<Link href={pageUrl(filter.page+1)}>Next page</Link>}</nav>
      {!queue.cases.length && <div className="form-card" style={{ marginTop: "1rem" }}><h2>No matching enquiries</h2><p>Clear filters or try a different queue view.</p></div>}
    </>
  );
}
