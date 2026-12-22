"use client";

import { useActionState } from "react";
import { createAccount, updateAccount } from "@/app/admin/actions";

export function CreateAccountForm() {
  const [result, action, pending] = useActionState(createAccount, {});
  return (
    <form className="form-card" action={action}>
      <h2>Create account</h2>
      {result.error && <p className="form-error" role="alert">{result.error}</p>}
      {result.message && <p role="status">{result.message}</p>}
      <div className="form-grid">
        <label className="field">Full name<input name="fullName" required minLength={2} maxLength={120} /></label>
        <label className="field">Email<input name="email" type="email" required maxLength={254} /></label>
        <label className="field">Password<input name="password" type="password" required minLength={16} maxLength={72} autoComplete="new-password" /></label>
        <label className="field">Role<select name="role"><option value="staff">Staff</option><option value="admin">Admin</option></select></label>
      </div>
      <div className="form-actions"><button className="button button--primary" disabled={pending}>{pending ? "Creating…" : "Create account"}</button></div>
    </form>
  );
}

export function AccountAccessForm({ account }: { account: { id: number; fullName: string; email: string; role: "admin" | "staff"; active: boolean } }) {
  const [result, action, pending] = useActionState(updateAccount.bind(null, account.id), {});
  return (
    <form className="form-card" action={action}>
      {result.error && <p className="form-error" role="alert">{result.error}</p>}
      {result.message && <p role="status">{result.message}</p>}
      <strong>{account.fullName}</strong><p>{account.email}</p>
      <div className="form-grid">
        <label className="field">Role<select name="role" defaultValue={account.role}><option value="staff">Staff</option><option value="admin">Admin</option></select></label>
        <label className="checkbox"><input type="checkbox" name="active" defaultChecked={account.active} /> Active access</label>
        <input type="hidden" name="fullName" value={account.fullName} />
      </div>
      <div className="form-actions"><button className="button button--nav" disabled={pending}>{pending ? "Saving…" : "Save access"}</button></div>
    </form>
  );
}
