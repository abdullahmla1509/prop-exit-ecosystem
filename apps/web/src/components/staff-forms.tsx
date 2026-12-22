"use client";

import { useActionState, useState, type FormEvent } from "react";
import { caseStatuses, priorities, type TriageCase } from "@propexit/contracts";
import { signIn, updateTriage } from "@/app/staff/actions";
import { assignAndUpdateCase, convertEnquiry as convertAdminEnquiry } from "@/app/admin/actions";
import { convertEnquiry as convertStaffEnquiry } from "@/app/staff/actions";
import { updateCaseDetails as updateAdminCase } from "@/app/admin/actions";
import { updateCaseDetails as updateStaffCase } from "@/app/staff/actions";
import { statusLabels } from "@/lib/staff-labels";

export function SignInForm() {
  const [result, action, pending] = useActionState(signIn, {});
  return (
    <form className="form-card" action={action}>
      {result.error && <p className="form-error" role="alert">{result.error}</p>}
      <div className="form-grid">
        <label className="field">Email address<input name="email" type="email" autoComplete="username" required /></label>
        <label className="field">Password<input name="password" type="password" autoComplete="current-password" required /></label>
      </div>
      <div className="form-actions"><button className="button button--primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button></div>
    </form>
  );
}

export function TriageForm({ item }: { item: TriageCase }) {
  const [result, action, pending] = useActionState(updateTriage.bind(null, item.reference), {});
  const [edits, setEdits] = useState({ version: item.version, status: item.status, priority: item.priority, nextAction: item.nextAction });
  const current = edits.version === item.version ? edits : {
    version: item.version, status: item.status, priority: item.priority, nextAction: item.nextAction,
  };
  const input = <K extends keyof typeof current>(key: K, value: (typeof current)[K]) => setEdits({ ...current, [key]: value });

  function confirmCurrent(event: FormEvent<HTMLFormElement>) {
    if (pending) event.preventDefault();
  }

  return (
    <form className="form-card" action={action} onSubmit={confirmCurrent}>
      <h2>Triage this case</h2>
      {result.error && <p className="form-error" role="alert">{result.error}</p>}
      {result.message && <p role="status">{result.message}</p>}
      <input type="hidden" name="version" value={item.version} />
      <div className="form-grid">
        <label className="field">Status<select name="status" value={current.status}
          onChange={event => input("status", event.currentTarget.value as TriageCase["status"])}>
          {caseStatuses.map(status => <option value={status} key={status}>{statusLabels[status]}</option>)}
        </select></label>
        <label className="field">Priority<select name="priority" value={current.priority}
          onChange={event => input("priority", event.currentTarget.value as TriageCase["priority"])}>
          {priorities.map(priority => <option value={priority} key={priority}>{priority === "urgent" ? "Urgent" : "Routine"}</option>)}
        </select></label>
        <label className="field field--wide">Next action<textarea name="nextAction" maxLength={500}
          value={current.nextAction} onChange={event => input("nextAction", event.currentTarget.value)} /></label>
      </div>
      <div className="form-actions"><button className="button button--primary" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button></div>
    </form>
  );
}

export function AdminTriageForm({
  item, users,
}: {
  item: TriageCase;
  users: Array<{ id: number; fullName: string; role: string; active: boolean }>;
}) {
  const [result, action, pending] = useActionState(assignAndUpdateCase.bind(null, item.reference), {});
  const [assigneeAccountId, setAssigneeAccountId] = useState(
    item.assigneeAccountId ? String(item.assigneeAccountId) : "",
  );
  return (
    <form className="form-card" action={action}>
      <h2>Assign and triage</h2>
      {result.error && <p className="form-error" role="alert">{result.error}</p>}
      {result.message && <p role="status">{result.message}</p>}
      <input type="hidden" name="version" value={item.version} />
      <div className="form-grid">
        <label className="field">Assignee<select name="assigneeAccountId" value={assigneeAccountId} onChange={event => setAssigneeAccountId(event.currentTarget.value)}>
          <option value="">Unassigned</option>
          {users.filter(user => user.active).map(user => <option key={user.id} value={user.id}>{user.fullName}</option>)}
        </select></label>
        <label className="field">Status<select name="status" defaultValue={item.status}>{caseStatuses.map(status => <option value={status} key={status}>{statusLabels[status]}</option>)}</select></label>
        <label className="field">Priority<select name="priority" defaultValue={item.priority}>{priorities.map(priority => <option value={priority} key={priority}>{priority === "urgent" ? "Urgent" : "Routine"}</option>)}</select></label>
        <label className="field field--wide">Next action<textarea name="nextAction" maxLength={500} defaultValue={item.nextAction} /></label>
      </div>
      <div className="form-actions"><button className="button button--primary" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button></div>
    </form>
  );
}

export function ConversionForm({
  item, conversion, role,
}: {
  item: TriageCase;
  conversion: { proposed:{fullName:string;email:string|null;phone:string|null}; matches:Array<{id:number;fullName:string;email:string|null;phone:string|null}>; conversionStatus:string; convertedCaseId:number|null; version:number };
  role:"admin"|"staff";
}) {
  const action = role==="admin" ? convertAdminEnquiry.bind(null,item.reference) : convertStaffEnquiry.bind(null,item.reference);
  const [result,submit,pending] = useActionState(action,{});
  if (conversion.conversionStatus==="converted") return (
    <div className="form-card"><h2>Converted to case</h2><p>This enquiry already has an authoritative case.</p>{conversion.convertedCaseId&&<a className="button button--primary" href={(role==="admin"?"/admin/cases/":"/staff/cases-detail/")+conversion.convertedCaseId}>Open case</a>}</div>
  );
  return (
    <form className="form-card" action={submit}>
      <h2>Convert to case</h2>
      {result.error&&<p className="form-error" role="alert">{result.error}</p>}
      <p>Original reference: <strong>{item.reference}</strong></p>
      <input type="hidden" name="version" value={conversion.version}/>
      <label className="checkbox"><input type="checkbox" name="confirmIdentity" required/> I confirmed whether this contact is the client or a representative.</label>
      {conversion.matches.length>0&&<label className="field">Link existing verified match<select name="clientId" defaultValue=""><option value="">Create a new client record</option>{conversion.matches.map(match=><option key={match.id} value={match.id}>{match.fullName} — {match.email||match.phone}</option>)}</select></label>}
      <label className="checkbox"><input type="checkbox" name="createClient" defaultChecked/> Create client record from submitted contact</label>
      <div className="form-grid">
        <label className="field">Client name<input name="fullName" defaultValue={conversion.proposed.fullName} maxLength={120}/></label>
        <label className="field">Email<input name="email" type="email" defaultValue={conversion.proposed.email||""}/></label>
        <label className="field">Phone<input name="phone" defaultValue={conversion.proposed.phone||""}/></label>
      </div>
      <div className="form-actions"><button className="button button--primary" disabled={pending}>{pending?"Converting…":"Convert to case"}</button></div>
    </form>
  );
}

export function CaseDetailsForm({
  item, role,
}: {
  item: {
    id:number; status:string; original_deadline:string|null; notice_deadline:string|null;
    next_action:string; version:number;
  };
  role:"admin"|"staff";
}) {
  const action = role==="admin"
    ? updateAdminCase.bind(null,item.id)
    : updateStaffCase.bind(null,item.id);
  const [result,submit,pending] = useActionState(action,{});
  const statuses=["open","in-progress","awaiting-client","awaiting-third-party","closed"];
  return (
    <form className="form-card" action={submit}>
      <h2>Case details</h2>
      {result.error&&<p className="form-error" role="alert">{result.error}</p>}
      {result.message&&<p role="status">{result.message}</p>}
      <input type="hidden" name="version" value={item.version}/>
      <div className="form-grid">
        <label className="field">Status<select name="status" defaultValue={item.status}>{statuses.map(status=><option value={status} key={status}>{status.replaceAll("-"," ")}</option>)}</select></label>
        <label className="field">Original deadline<input name="originalDeadline" type="date" defaultValue={item.original_deadline||""}/></label>
        <label className="field">Notice deadline<input name="noticeDeadline" type="date" defaultValue={item.notice_deadline||""}/></label>
        <label className="field field--wide">Next action<textarea name="nextAction" maxLength={500} defaultValue={item.next_action||""}/></label>
      </div>
      <div className="form-actions"><button className="button button--primary" disabled={pending}>{pending?"Saving…":"Save case details"}</button></div>
    </form>
  );
}
