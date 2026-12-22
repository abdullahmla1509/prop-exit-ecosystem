import { workspaceFetch } from "@/lib/staff-session";
import { AccountAccessForm, CreateAccountForm } from "@/components/account-forms";

type Account = { id: number; fullName: string; email: string; role: "admin" | "staff"; active: boolean; createdAt: string };

export default async function AdminUsers() {
  const response = await workspaceFetch("/admin/users");
  if (!response.ok) throw new Error("The account directory is unavailable.");
  const accounts = await response.json() as Account[];
  return (
    <>
      <div className="section-heading"><div><span className="eyebrow">Access</span><h1>Named accounts</h1></div></div>
      <div className="reading-grid">
        <CreateAccountForm />
        <div className="stack">
          {accounts.map(account => <AccountAccessForm account={account} key={account.id} />)}
        </div>
      </div>
    </>
  );
}
