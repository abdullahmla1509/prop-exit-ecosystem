import { workspaceFetch } from "@/lib/staff-session";

export default async function AdminAudit({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const input = await searchParams;
  const page = /^\d+$/.test(String(input.page)) ? Math.max(1, Number(input.page)) : 1;
  const response = await workspaceFetch("/admin/audit?page=" + page);
  if (!response.ok) throw new Error("The audit log is unavailable.");
  const audit = await response.json() as {
    events: Array<{ id: number; actorEmail: string | null; action: string; targetType: string; targetId: string; createdAt: string }>;
    total: number; page: number; pageSize: number;
  };
  return (
    <>
      <div className="section-heading"><div><span className="eyebrow">History</span><h1>Audit log</h1></div></div>
      <div className="dashboard-table-card"><table className="dashboard-table">
        <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th></tr></thead>
        <tbody>{audit.events.map(event => <tr key={event.id}>
          <td>{new Date(event.createdAt).toLocaleString()}</td><td>{event.actorEmail || "System"}</td>
          <td>{event.action}</td><td>{event.targetType}: {event.targetId}</td>
        </tr>)}</tbody>
      </table></div>
      {!audit.events.length && <div className="form-card" style={{ marginTop: "1rem" }}><h2>No audit events</h2></div>}
    </>
  );
}
