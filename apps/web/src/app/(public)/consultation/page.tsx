import type { Metadata } from "next";
import { serviceIds, type ServiceId } from "@propexit/contracts";
import { IntakeForm } from "@/components/intake-form";
import { PageIntro } from "@/components/service-ui";

export const metadata: Metadata = { title: "Request a Private Consultation" };

export default async function Consultation({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const initial = serviceIds.find(id => id === service) ?? "unsure";
  return (
    <>
      <PageIntro eyebrow="Request a consultation" title="Tell us what you’d like to discuss."
        body="Choose the topic that fits your situation and share the dates that matter. We’ll explain what to prepare next." />
      <section className="form-section">
        <div className="shell reading-grid">
          <IntakeForm initialService={initial as ServiceId} />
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
