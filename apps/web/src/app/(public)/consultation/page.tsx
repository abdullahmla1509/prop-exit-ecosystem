import type { Metadata } from "next";
import { serviceIds, type ServiceId } from "@propexit/contracts";
import { IntakeForm } from "@/components/intake-form";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { deadlineNote } from "@/lib/content";
import styles from "../services/hub.module.css";
import layout from "./consultation.module.css";
import { randomUUID } from "node:crypto";
import { publicMetadata } from "@/lib/public-seo";

export const metadata = publicMetadata({
  path: "/consultation",
  title: "Request a UAE Property Consultation",
  description:
    "Request a private consultation about a UAE property purchase, sale, resale or developer payment. Share your question and flag any instalment or notice deadline.",
});

export default async function Consultation({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string | string[];
    reference?: string | string[];
    formError?: string | string[];
  }>;
}) {
  const { service, reference, formError } = await searchParams;
  const initial = serviceIds.find((id) => id === service) ?? "unsure";
  const submittedReference =
    typeof reference === "string" && /^PX-[A-Z0-9]{20}$/.test(reference)
      ? reference
      : undefined;
  const lowScriptError = typeof formError === "string" ? formError : undefined;
  return (
    <div className={styles.hub}>
      <section className={`page-intro ${layout.intro}`}>
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light">
            <span className="gold-rule" /> Private consultations across the UAE
          </span>
          <h1>Tell us what you’d like to discuss.</h1>
          <p>
            Choose a topic, share your question and flag any payment or notice
            deadline.
          </p>
        </div>
      </section>
      <section className={layout.entry}>
        <div className="shell reading-grid">
          <IntakeForm
            initialService={initial as ServiceId}
            initialRequestId={randomUUID()}
            submittedReference={submittedReference}
            formError={lowScriptError}
          />
          <aside className={`side-panel ${layout.help}`}>
            <h2>What to include</h2>
            <p>
              If you’re unsure which topic fits, choose “Initial consultation”.
              In the brief summary, tell us where you are in the process and
              what you need to decide.
            </p>
            <h3>Which date matters?</h3>
            <p>
              For developer payments, give the next instalment date if known. If
              you received a formal notice, select “Yes” and enter its stated
              deadline. Use “Other important deadline” for a signing date or
              another time limit.
            </p>
            <p className="notice">{deadlineNote}</p>
            <a href="#prepare">See what to have ready</a>
          </aside>
        </div>
      </section>
      <section className="section process-section" id="prepare" tabIndex={-1}>
        <div className="shell">
          <span className="eyebrow">Optional preparation</span>
          <h2 id="records">What to have ready</h2>
          <p className={styles.lead}>
            Start with the records you have. You can send an enquiry before
            gathering everything on this list.
          </p>
          <p className={styles.hint}>Scroll across for related guidance.</p>
          <div
            className={styles.scroll}
            role="region"
            aria-labelledby="records"
            tabIndex={0}
          >
            <table aria-labelledby="records">
              <thead>
                <tr>
                  <th scope="col">Your enquiry</th>
                  <th scope="col">Useful details to have</th>
                  <th scope="col">Related guidance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Purchase</th>
                  <td>
                    Project and unit details, the offer or draft agreement,
                    booking terms and proposed instalment dates.
                  </td>
                  <td>
                    <a href="/guides/property-purchase-consultation-checklist">
                      Purchase checklist
                    </a>
                    . For a Dubai development, check reported completion through{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
                      DLD’s Project Status Enquiry
                    </a>
                    .
                  </td>
                </tr>
                <tr>
                  <th scope="row">Sale or resale</th>
                  <td>
                    Available contract, registration or title evidence,
                    outstanding payments and the transfer date you’re
                    considering.
                  </td>
                  <td>
                    <a href="/guides/sale-resale-consultation-checklist">
                      Sale and resale checklist
                    </a>
                    . For an existing property, use{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/verify-title-deed-overview/">
                      Verify Title Deed
                    </a>{" "}
                    to check the validity of a Dubai Land Department (DLD) deed.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Developer payment support</th>
                  <td>
                    Current schedule, latest balance statement and receipts. For
                    a notice, record the sender, delivery date and stated
                    deadline.
                  </td>
                  <td>
                    <a href="/guides/developer-payment-notice-checklist">
                      Review a developer notice
                    </a>{" "}
                    or{" "}
                    <a href="/guides/revise-developer-payment-plan">
                      prepare a revised payment proposal
                    </a>
                    .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section shell" id="after-submission">
        <div className="section-heading">
          <h2>What happens after you submit?</h2>
          <a className="text-link" href="/how-it-works">
            How consultations work
          </a>
        </div>
        <ol className="takeaway-grid" role="list">
          <li className="takeaway-card">
            <span className="takeaway-icon" aria-hidden="true">
              01
            </span>
            <h3>Send your enquiry</h3>
            <p>
              Check your contact details and dates before sending. If the form
              flags a field, correct it and try again.
            </p>
          </li>
          <li className="takeaway-card">
            <span className="takeaway-icon" aria-hidden="true">
              02
            </span>
            <h3>Keep your reference</h3>
            <p>
              When you see “Request received”, save the PropExit reference shown
              on screen. It confirms receipt and helps us identify your enquiry
              when you follow up.
            </p>
          </li>
          <li className="takeaway-card">
            <span className="takeaway-icon" aria-hidden="true">
              03
            </span>
            <h3>Review and follow-up</h3>
            <p>
              Our team reviews the information you sent and follows up to
              clarify your question, discuss what to prepare and agree the next
              step with you.
            </p>
          </li>
        </ol>
        <div className={layout.notes}>
          <h3>Privacy and further help</h3>
          <p>
            Keep identity numbers, bank details and private documents out of the
            form. If copies are needed, we’ll explain how to share them
            securely. Read the <a href="/privacy">pilot privacy notice</a> or{" "}
            <a href="/faq">browse common questions</a>.
          </p>
          <p>
            Keep track of any deadlines while we review your enquiry. If you’ve
            already filed an eligible real estate application with DLD, use{" "}
            <a href="https://dubailand.gov.ae/en/eservices/procedure-status-enquiry-overview/">
              DLD’s Application Status Enquiry
            </a>{" "}
            with the details of that filing. Your PropExit reference is only for
            your consultation.
          </p>
        </div>
      </section>
    </div>
  );
}
