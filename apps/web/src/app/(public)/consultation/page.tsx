import type { Metadata } from "next";
import { serviceIds, type ServiceId } from "@propexit/contracts";
import { IntakeForm } from "@/components/intake-form";
import { PageIntro } from "@/components/service-ui";
import { randomUUID } from "node:crypto";
import { publicMetadata } from "@/lib/public-seo";

export const metadata = publicMetadata({
  path: "/consultation",
  title: "Request a Private Consultation",
  description: "Share a property or developer payment concern and request a private PropExit consultation.",
});

export default async function Consultation({ searchParams }: {
  searchParams: Promise<{ service?: string | string[]; reference?: string | string[]; formError?: string | string[] }>;
}) {
  const { service, reference, formError } = await searchParams;
  const initial = serviceIds.find(id => id === service) ?? "unsure";
  const submittedReference = typeof reference === "string" && /^PX-[A-Z0-9]{20}$/.test(reference) ? reference : undefined;
  const lowScriptError = typeof formError === "string" ? formError : undefined;
  return (
    <>
      <PageIntro eyebrow="Request a consultation" title="Tell us what you’d like to discuss."
        body="Choose the topic that fits your situation and share the dates that matter. We’ll explain what to prepare next." />
      <section className="form-section">
        <div className="shell reading-grid">
          <IntakeForm
            initialService={initial as ServiceId}
            initialRequestId={randomUUID()}
            submittedReference={submittedReference}
            formError={lowScriptError}
          />
          <aside className="side-panel">
            <h2>What to have ready</h2>
            <p>Bring the property or proposal details, payment schedule, or any notices relevant to your situation.</p>
            <p>We’ll explain how to share copies securely if they are needed.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
