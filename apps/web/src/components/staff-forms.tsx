"use client";

import { useActionState, useState, type FormEvent } from "react";
import { caseStatuses, priorities, type TriageCase } from "@propexit/contracts";
import { signIn, updateTriage } from "@/app/staff/actions";
import { assignAndUpdateCase } from "@/app/admin/actions";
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
  return (
    <form className="form-card" action={action}>
      <h2>Assign and triage</h2>
      {result.error && <p className="form-error" role="alert">{result.error}</p>}
      {result.message && <p role="status">{result.message}</p>}
      <input type="hidden" name="version" value={item.version} />
      <div className="form-grid">
        <label className="field">Assignee<select name="assigneeAccountId" defaultValue={item.assigneeAccountId ? String(item.assigneeAccountId) : ""}>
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
