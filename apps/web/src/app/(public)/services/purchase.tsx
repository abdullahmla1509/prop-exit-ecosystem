import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
  Check,
  FileText,
  Layers3,
} from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import type { optionalRecords } from "@/lib/editorial";
import styles from "./hub.module.css";

export const purchaseSeo = {
  title: "Dubai Property Purchase Consultation",
  description:
    "Before reserving a Dubai property, compare instalments, review booking terms and see which registration records to ask for before you sign.",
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
    title: "Contract and booking terms",
    items: [
      "Have the reservation form, draft SPA and any attachments ready. Highlight the signing date and cancellation wording.",
      "Save developer correspondence about incentives or refunds. Note any promise you still need in writing.",
    ],
  },
  {
    title: "Payments and registration",
    items: [
      "Bring the written schedule and any receipts. Separate amounts due now, during construction and at handover.",
      "Keep any available registration or title records handy. If you’re still considering the offer, list the evidence you want to ask about.",
    ],
  },
];

const steps = [
  [
    "Tell us your priorities",
    "Choose the property and transaction stages in the enquiry form. Mention the next decision, its date and your main concern, such as the amount due before signing.",
  ],
  [
    "Review the offer together",
    "Work through your available records in the consultation. Compare the written terms with what you understood and identify payments that depend on a date or milestone.",
  ],
  [
    "Agree what to ask next",
    "Decide which questions to send to the developer, seller or finance provider. If a key term is missing, ask for a written answer and compare it with the draft before deciding.",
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
            <span className="gold-rule" /> Dubai property services
          </span>
          <h1>{service.title}</h1>
          <p>
            Before you reserve an off-plan unit, pay a booking amount or sign,
            talk through what you’ll owe and when. We’ll help you identify which
            terms to clarify in writing while you’re still weighing the offer.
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
            <span className="eyebrow">Before you commit</span>
            <h2>When a consultation helps</h2>
          </div>
        </div>
        <div className="takeaway-grid">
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
          <span className="eyebrow">Buyer’s comparison</span>
          <h2 id="purchase-types">What to check for each purchase type</h2>
          <p className={styles.lead}>
            For an off-plan purchase, start with the project and the developer’s
            offer for your unit. For a completed property, start with the
            property records and proposed transfer arrangements.
          </p>
          <p className={styles.hint}>
            Scroll across to compare both purchase types.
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
                  <th scope="col">Check</th>
                  <th scope="col">Off-plan unit</th>
                  <th scope="col">Completed property</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Property details</th>
                  <td>
                    Use{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
                      Dubai Land Department’s Project Status Enquiry
                    </a>{" "}
                    to check project details and reported completion. Match the
                    unit number and layout to the offer separately.
                  </td>
                  <td>
                    Compare the unit, area and parking details in the offer with
                    the available records and what you viewed.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Evidence</th>
                  <td>
                    The developer uses{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale">
                      DLD’s initial sale registration service
                    </a>{" "}
                    for an off-plan sale. Ask how you’ll receive the provisional
                    registration e-certificate after registration.
                  </td>
                  <td>
                    Use{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/verify-title-deed-overview/">
                      DLD’s Verify Title Deed service
                    </a>{" "}
                    to check the validity of a title deed issued by Dubai Land
                    Department (DLD).
                  </td>
                </tr>
                <tr>
                  <th scope="row">Contract terms</th>
                  <td>
                    Compare the reservation form with the draft SPA. Check
                    cancellation wording and what happens if handover moves.
                  </td>
                  <td>
                    Check the proposed transfer date, when you would get
                    possession and which fixtures are included.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Payments</th>
                  <td>
                    Which instalments fall on fixed dates? Which depend on
                    construction progress or handover?
                  </td>
                  <td>
                    What is due before transfer and on the day? If you’re
                    financing the purchase, check when funds would be available.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Written answers</th>
                  <td>
                    Ask whether the booking amount counts towards the price and
                    when, if ever, it can be refunded.
                  </td>
                  <td>
                    Ask who pays each quoted cost and what the agreement says if
                    financing or transfer is delayed.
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
        <div className="takeaway-grid">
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
              No. It describes the project as a whole. For an initial off-plan
              sale, ask the developer about the registration record for your
              specific unit. For a completed property, checking a DLD-issued
              title deed is a separate step.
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
              <h2>Talk through your offer.</h2>
              <p>
                Tell us what you’re considering and when you need to decide. The
                enquiry form opens with the purchase topic selected.
              </p>
              <Request id={service.id} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
