import type { Metadata } from "next";
import { PageIntro } from "@/components/service-ui";

export const metadata: Metadata = { title: "Pilot Privacy Notice", robots: { index: false } };

export default function Privacy() {
  return (
    <>
      <PageIntro eyebrow="Privacy" title="Consultation intake privacy" body="Development and staging pilot." />
      <section className="section"><article className="shell prose">
        <h2>Information submitted</h2>
        <p>The intake saves the contact, service, context and deadline fields you submit. Staff with access to the triage workspace can review them. Use sample data during development and staging.</p>
        <h2>Keep documents private</h2>
        <p>Keep identity numbers, bank details, and private documents out of public forms. The final privacy notice and support contact must be approved before live intake.</p>
      </article></section>
    </>
  );
}
