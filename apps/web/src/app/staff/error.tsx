"use client";

import Link from "next/link";

export default function StaffError({ reset }: { reset: () => void }) {
  return <div className="form-card">
    <h1>Staff service unavailable</h1><p>Try again or return to the sign-in page.</p>
    <div className="button-row"><button className="button button--primary" onClick={reset}>Try again</button>
      <Link className="button button--nav" href="/staff/sign-in">Staff sign-in</Link></div>
  </div>;
}
