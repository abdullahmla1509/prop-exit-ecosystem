import {notFound} from "next/navigation"
import { workspaceFetch } from "@/lib/staff-session";
import Link from "next/link";
import { CaseDetailsForm } from "@/components/staff-forms";
import { DocumentModal } from "@/components/document-modal";
import { serviceLabels, type ServiceId } from "@propexit/contracts";

export default async function StaffCaseDetail({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
 if(!/^\d+$/.test(id))notFound();
  const [caseResponse, notesResponse, docsResponse, followupsResponse, proposalsResponse,activityResponse] = await Promise.all([
    workspaceFetch("/cases/"+id),workspaceFetch("/cases/"+id+"/notes"),workspaceFetch("/cases/"+id+"/documents"),
    workspaceFetch("/cases/"+id+"/follow-ups"),workspaceFetch("/cases/"+id+"/proposals"),workspaceFetch("/cases/"+id+"/activity"),
  ]);
  if (!caseResponse.ok) return <div className="form-card"><h1>Case not found</h1><Link href="/staff/cases-list">Back to cases</Link></div>;
  const item=await caseResponse.json(); const notes=notesResponse.ok?await notesResponse.json():[]; const docs=docsResponse.ok?await docsResponse.json():[]; const followups=followupsResponse.ok?await followupsResponse.json():[]; const proposals=proposalsResponse.ok?await proposalsResponse.json():[];
  const activity:{action:string,actor:string,createdAt:string}[]=activityResponse.ok?await activityResponse.json():[]
  return <>
    <div className="section-heading"><div><span className="eyebrow">Case {item.reference}</span><h1>{item.clientName}</h1></div></div>
    <div className="reading-grid"><div className="form-card"><h2>Overview</h2><dl className="case-fields"><div><dt>Service</dt><dd>{serviceLabels[item.service as ServiceId] || item.service}</dd></div><div><dt>Status</dt><dd>{item.status}</dd></div><div><dt>Assignee</dt><dd>{item.assignee || "Unassigned"}</dd></div><div><dt>Original deadline</dt><dd>{item.original_deadline || "Not provided"}</dd></div><div><dt>Next action</dt><dd>{item.next_action || "None"}</dd></div></dl></div><CaseDetailsForm item={item} role="staff"/><div className="form-card"><h2>Notes</h2>{notes.map((n:any)=><p key={n.id}><strong>{n.author}</strong> · {new Date(n.createdAt).toLocaleString()}<br/> {n.body}</p>)}{!notes.length&&<p>No notes.</p>}</div></div>
    <div className="reading-grid" style={{marginTop:"1rem"}}><div className="form-card"><h2>Documents</h2><div className="document-list">{docs.map((d:any)=><DocumentModal key={d.id} caseId={id} documentId={d.id} filename={d.filename} category={d.category}/>)}</div>{!docs.length&&<p>No documents.</p>}</div><div className="form-card"><h2>Follow-ups</h2>{followups.map((f:any)=><p key={f.id}><strong>{f.title}</strong> — {f.status}</p>)}{!followups.length&&<p>No follow-ups.</p>}</div></div>
    <div className="form-card" style={{marginTop:"1rem"}}><h2>Proposals</h2>{proposals.map((p:any)=><p key={p.id}><strong>{p.title}</strong> — {p.status}</p>)}{!proposals.length&&<p>No proposals.</p>}</div>
  <section className="form-card"><h2>Activity</h2>{activity.map((entry,i)=><p key={i}>{entry.createdAt} - {entry.action} - {entry.actor}</p>)}</section>
  </>;
}
