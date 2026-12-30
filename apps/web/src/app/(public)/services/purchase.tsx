import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
  ClipboardCheck,
  Check,
  FileText,
  Layers3,
} from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import type { optionalRecords } from "@/lib/editorial";
import styles from "./hub.module.css";

export const purchaseSeo = {
  title: "Off-Plan Consultations for Dubai Property Buyers",
  description:
    "Compare Dubai off-plan offers, review booking terms and SPA payment milestones, and learn which registration records to ask for after signing.",
};

const scenarios = [
  {
    icon: Layers3,
    title: "Two offers look similar",
    body: "A lower booking amount can leave a larger payment at handover. We can line up both schedules and compare how much you would have paid by the same date.",
  },
  {
    icon: CalendarClock,
    title: "You’re asked to reserve today",
    body: "Review what the booking payment covers, how long the offer stands and what the form says about cancellation. Flag any refund promise you’ve only heard in conversation.",
  },
  {
    icon: FileText,
    title: "The draft differs from the offer",
    body: "Compare the draft sale and purchase agreement (SPA) with the reservation form. We can help you spot changes to the unit details, payment dates or handover terms to query before signing.",
  },
  {
    icon: ClipboardCheck,
    title: "You’ve signed and need a record",
    body: "We can help you sort the signed copies and receipts you have, then list what to ask the developer about initial registration for your unit.",
  },
];

const checklist = [
  {
    title: "Offer and unit details",
    items: [
      "Keep the dated offer, project name, building, unit number and floor plan together.",
      "Mark any differences in area, parking or included finishes between the offer and the proposed contract.",
    ],
  },
  {
    title: "Reservation form or draft SPA",
    items: [
      "Have the reservation form, draft SPA and any attachments ready. Highlight the signing date and cancellation wording.",
      "Save developer correspondence about incentives or refunds. Note any promise you still need in writing.",
    ],
  },
  {
    title: "Payment schedule and correspondence",
    items: [
      "Bring the written schedule and any receipts. Separate amounts due now, during construction and at handover.",
      "Pair any revised dates or amounts with the developer’s messages and written payment instructions.",
    ],
  },
  {
    title: "Registration evidence, if available",
    items: [
      "Note the developer’s application reference, submission date and latest update, if you have them.",
      "Keep any provisional registration e-certificate with your signed SPA. Flag any differences in the unit or buyer details.",
    ],
  },
];

const steps = [
  [
    "Identify your purchase stage",
    "Choose the property and transaction stages in the enquiry form. Mention the next decision, its date and your main concern, such as the amount due before signing.",
  ],
  [
    "Review available terms and records",
    "Work through your available records in the consultation. Compare the written terms with what you understood and identify payments that depend on a date or milestone.",
  ],
  [
    "Agree what to clarify and the next step",
    "Choose the first question to send to the developer. For example, ask for a revised schedule before reserving or a registration update after signing.",
  ],
];

function Request({ id }: { id: string }) {
  return (
    <a className="button button--primary" href={"/consultation?service=" + id}>
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function PurchasePage({
  service,
  resources,
}: {
  service: (typeof services)[number];
  resources: Awaited<ReturnType<typeof optionalRecords>>;
}) {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light">
            <span className="gold-rule" /> Property Consultations
          </span>
          <h1>{service.title}</h1>
          <p>
            Buying off-plan in Dubai? We’ll review your offer, booking documents
            and payment schedule with you before you reserve or sign. If you’ve
            already signed, we can help you identify which records to request.
          </p>
          <div className="button-row">
            <Request id={service.id} />
            <a className="button button--glass" href="#checklist">
              Preparation checklist <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section className="section shell" id="situations">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Your starting point</span>
            <h2>When a consultation can help</h2>
          </div>
        </div>
        <div className="ready-grid">
          {scenarios.map(({ icon: Icon, title, body }) => (
            <article key={title} className="takeaway-card">
              <span className="takeaway-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section process-section" id="comparison">
        <div className="shell">
          <span className="eyebrow">Off-plan purchase timeline</span>
          <h2 id="purchase-types">What to check at each stage</h2>
          <p className={styles.hint}>
            Scroll across to see what to review and confirm.
          </p>
          <div
            className={styles.scroll}
            role="region"
            aria-labelledby="purchase-types"
            tabIndex={0}
          >
            <table aria-labelledby="purchase-types">
              <thead>
                <tr>
                  <th scope="col">Stage</th>
                  <th scope="col">What to review</th>
                  <th scope="col">What to confirm</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Before reservation</th>
                  <td>
                    Match the project, building and unit number to the offer and
                    floor plan. Read the booking terms.
                  </td>
                  <td>
                    Check project details and reported progress in{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
                      Dubai Land Department’s Project Status Enquiry
                    </a>. Ask in writing how the booking amount affects the price
                    and whether any refund terms apply.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Before signing the SPA</th>
                  <td>
                    Compare the draft with the reservation form, especially
                    payment milestones, handover wording and written payment instructions.
                  </td>
                  <td>
                    Ask the developer to confirm the payee, what triggers each
                    instalment and how a change to the handover date would
                    affect the schedule.
                  </td>
                </tr>
                <tr>
                  <th scope="row">After signing</th>
                  <td>
                    Match your signed SPA and receipts to the unit and payment
                    schedule. Check any registration correspondence.
                  </td>
                  <td>
                    The developer can use{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale">
                      DLD’s initial sale registration service
                    </a>{" "}
                    to register the sale in Dubai’s provisional register.
                    Ask for the status and how to obtain the provisional
                    registration e-certificate for your unit.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section shell" id="checklist" tabIndex={-1}>
        <span className="eyebrow">Preparation checklist</span>
        <h2>What to bring to your consultation</h2>
        <p className={styles.lead}>
          Start with the records you have. Keep them ready for the conversation
          and leave documents, identity numbers and bank details out of the
          enquiry form.
        </p>
        <div className="ready-grid">
          {checklist.map((group) => (
            <div className="ready-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <Check size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="section process-section" id="process">
        <div className="shell">
          <h2>How the consultation works</h2>
          <ol className="steps-grid" role="list">
            {steps.map(([title, body], i) => (
              <li className="step" key={title}>
                <span className="step-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell section faq-layout" id="questions">
        <div>
          <span className="eyebrow">Related guidance</span>
          <h2>Common buyer questions</h2>
          <p className={styles.lead}>
            <a
              className="text-link"
              href="/guides/property-purchase-consultation-checklist"
            >
              Purchase checklist <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </p>
          <p className={styles.lead}>
            Buying from an existing owner? See{" "}
            <a href="/services/sale-resale-consultation">Resale Consultations</a>.
            If your agreed handover date has passed, see{" "}
            <a href="/services/delayed-handover">Delayed Handover</a>.
          </p>
          {resources.map((r) => (
            <p key={r.id}>
              <a href={r.path}>{r.copy.title}</a>
            </p>
          ))}
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>Can I get help before I pay a booking amount?</summary>
            <p>
              Yes. Bring the offer and the proposed reservation terms. We can
              review what you’re being asked to agree to and help you frame
              questions about the payment before you decide.
            </p>
          </details>
          <details className="faq-item">
            <summary>What if I haven’t received a draft SPA?</summary>
            <p>
              Use the unit offer, payment schedule and messages you have. Ask
              when you can review the draft and whether any booking terms would
              already apply by then.
            </p>
          </details>
          <details className="faq-item">
            <summary>What should I clarify about instalments?</summary>
            <p>
              Ask for each amount, due date or construction milestone in
              writing. Check how you’ll be notified when a milestone is reached.
              If you already need to change several dates, see{" "}
              <a href="/services/payment-plan-restructuring">Payment Rescheduling</a>.
              For one instalment, see{" "}
              <a href="/services/developer-grace-period">Developer Grace Periods</a>.
            </p>
          </details>
          <details className="faq-item">
            <summary>How can I check progress on a Dubai project?</summary>
            <p>
              Use the{" "}
              <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
                DLD project lookup
              </a>{" "}
              with the project name or number. If the reported completion
              percentage differs from a figure in the offer, ask the developer
              to explain the difference in writing.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              Does the project lookup confirm my unit is registered?
            </summary>
            <p>
              No. It shows project information. Ask the developer for the
              initial sale registration reference and any certificate issued
              for your unit. If registration remains unresolved, see{" "}
              <a href="/services/non-registration">Non-Registration</a>.
            </p>
          </details>
        </div>
      </section>
      <section className="section cta-section">
        <div className="shell">
          <div className="cta-panel">
            <ScrollOrnament kind="prism" />
            <div className="cta-content">
              <span className="eyebrow eyebrow--light">
                Private consultations
              </span>
              <h2>Discuss your off-plan purchase.</h2>
              <p>
                Tell us where you are in the purchase and which date matters next.
                The form opens with “Purchase consultation” selected.
              </p>
              <Request id={service.id} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
