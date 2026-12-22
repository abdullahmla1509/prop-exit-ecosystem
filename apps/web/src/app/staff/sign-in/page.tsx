import { SignInForm } from "@/components/staff-forms";
import { Wordmark } from "@/components/brand";

export default function SignIn() {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <Wordmark />
        <div className="auth-heading">
          <span className="eyebrow">Secure workspace</span>
          <h1>Sign in</h1>
          <p>Review your assigned consultations or manage PropExit operations.</p>
        </div>
        <SignInForm />
        <a className="auth-public-link" href="/">View public site</a>
      </div>
    </main>
  );
}
