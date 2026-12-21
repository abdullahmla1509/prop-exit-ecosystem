import type { Metadata } from "next";
import { ConsultationCta, PageIntro, Steps } from "@/components/service-ui";

export const metadata: Metadata = { title: "How It Works" };

export default function Process() {
  return (
    <>
      <PageIntro eyebrow="How it works" title="From consultation to a clear next step."
        body="Tell us about your property decision or payment concern. We’ll explain what to prepare and how your case can proceed." />
      <Steps />
      <section className="section"><article className="shell prose">
        <h2>When further support is needed</h2>
        <p>Before additional work, we’ll explain the provider, scope, fees and authority needed. For payment support, review the proposed dates and figures before any authorized communication goes out.</p>
        <p>If a developer offers different terms, review the response and confirm any agreed terms and dates in writing. Your current obligations continue until an agreed change takes effect.</p>
      </article></section>
      <ConsultationCta />
    </>
  );
}
