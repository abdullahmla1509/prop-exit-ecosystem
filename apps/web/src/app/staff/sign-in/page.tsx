import { SignInForm } from "@/components/staff-forms";

export default function SignIn() {
  return <div className="staff-login">
    <div className="section-heading"><div><span className="eyebrow">Staff workspace</span><h1>Sign in</h1><p>Review and manage consultation requests.</p></div></div>
    <SignInForm />
  </div>;
}
