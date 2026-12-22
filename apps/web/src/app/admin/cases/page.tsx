import Link from "next/link";
import { workspaceFetch } from "@/lib/staff-session";
import { serviceLabels, type ServiceId } from "@propexit/contracts";

export default async function AdminCases() {
  const response = await workspaceFetch("/cases");
  if (!response.ok) throw new Error("Cases are unavailable.");
  const cases = await response.json() as Array<{ id:number;reference:string;clientName:string;service:string;status:string;priority:string;assignee:string|null;nextAction:string }>;
  return <>
    <div className="section-heading"><div><span className="eyebrow">Case management</span><h1>Cases</h1></div></div>
    <div className="dashboard-table-card"><table className="dashboard-table"><thead><tr><th>Case</th><th>Client</th><th>Service</th><th>Status</th><th>Assignee</th><th></th></tr></thead><tbody>
      {cases.map(item => <tr key={item.id}><td>{item.reference}</td><td>{item.clientName}</td><td>{serviceLabels[item.service as ServiceId] || item.service}</td><td>{item.status}</td><td>{item.assignee || "Unassigned"}</td><td><Link href={"/admin/cases/"+item.id}>Open</Link></td></tr>)}
    </tbody></table></div>
  </>;
}
