import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
  Check,
  FileText,
  Landmark,
} from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import type { optionalRecords } from "@/lib/editorial";
import styles from "./hub.module.css";

export const resaleSeo = {
  title: "Dubai Property Sale & Resale Consultation",
  description:
    "Considering a sale before handover in Dubai? Check your contract, registration records, developer conditions and payment dates before agreeing to a transfer.",
};

const scenarios = [
  {
    icon: Landmark,
    title: "You bought off-plan",
    body: "You’re considering a resale before handover. We can compare your proposed sale date with the milestones in your sale and purchase agreement (SPA).",
  },
  {
    icon: FileText,
    title: "A buyer wants a date",
    body: "Before you commit, we can review the developer’s written conditions and flag questions about consent, paperwork or costs that still need an answer.",
  },
  {
    icon: CalendarClock,
    title: "An instalment comes first",
    body: "What if the transfer takes longer than expected? We can identify what falls due in the meantime and help you decide whether to discuss payment support separately.",
  },
];

const records = [
  {
    title: "Contract and registration",
    items: [
      "Find your signed SPA and any amendments. Mark clauses about resale, assignment and handover.",
      "Match the unit number and purchaser details across the contract and your registration record or title deed. Flag any differences.",
    ],
  },
  {
    title: "Payments and dates",
    items: [
      "Compare your schedule and latest statement with your receipts. Mark the outstanding balance and any arrears you question.",
      "Put the next instalment, notice deadline and proposed transfer date in order so you can see which comes first.",
    ],
  },
  {
    title: "Developer communications",
    items: [
      "Keep notices, emails and replies together with the dates you received them. Highlight any action requested.",
      "Ask for the current transfer conditions in writing for your unit. Keep the reply alongside any earlier or conflicting instructions.",
    ],
  },
];

const steps = [
  [
    "Confirm the stage",
    "Choose the property stage in your enquiry. Tell us whether you’re exploring a resale, reviewing an offer or already committed, and give the nearest deadline.",
  ],
  [
    "Review the records",
    "During the consultation, compare your agreement, payment history and the developer’s response. Separate confirmed conditions from questions that still need a written answer.",
  ],
  [
    "Agree what comes first",
    "For a resale, leave with a checklist of points to confirm before agreeing terms. If a payment falls due first, discuss whether to prepare a separate request to the developer.",
  ],
];

function Request({ id }: { id: string }) {
  return (
    <a className="button button--primary" href={"/consultation?service=" + id}>
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function ResalePage({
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
            Thinking of selling before handover? A private consultation helps
            you check what you’ve agreed to, what you still owe and what to ask
            the developer before promising a transfer date.
          </p>
          <div className="button-row">
            <Request id={service.id} />
            <a className="button button--glass" href="#checklist">
              Preparation checklist <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section className="shell section" id="situations">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Your decision</span>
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
      <section className="section process-section" id="stage">
        <div className="shell">
          <span className="eyebrow">Transaction stage</span>
          <h2 id="stage-heading">Where are you in the sale?</h2>
          <p className={styles.lead}>
            Dubai’s{" "}
            <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2008/Law%20No.%20%2813%29%20of%202008.pdf#page=2">
              Interim Property Register law (Article 3, PDF)
            </a>{" "}
            covers the registration of dealings in units sold off-plan. Ask
            Dubai Land Department (DLD) which record applies to your unit if
            you’re unsure of its registration status.
          </p>
          <p className={styles.hint}>
            Scroll across to compare checks and next steps.
          </p>
          <div
            className={styles.scroll}
            role="region"
            aria-labelledby="stage-heading"
            tabIndex={0}
          >
            <table aria-labelledby="stage-heading">
              <thead>
                <tr>
                  <th scope="col">Your situation</th>
                  <th scope="col">What to check</th>
                  <th scope="col">Next step</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Off-plan resale before handover</th>
                  <td>
                    SPA terms, interim registration evidence, payment status and
                    written developer requirements.
                  </td>
                  <td>
                    <a href="#checklist">Gather your records</a> and ask which
                    approvals apply before proposing a date.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Sale of a completed property</th>
                  <td>
                    Ownership evidence, such as a title deed, and the
                    requirements for your type of sale.
                  </td>
                  <td>
                    We can discuss sale preparation. For the registration
                    procedure, see{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/property-sale-registration">
                      DLD’s Property Sale Registration service
                    </a>
                    . PropExit does not register the sale.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Payment due or notice received</th>
                  <td>
                    Amount due, payment date, response deadline and whether the
                    proposed sale would happen later.
                  </td>
                  <td>
                    Use the{" "}
                    <a href="/guides/developer-payment-notice-checklist">
                      payment notice checklist
                    </a>
                    . If you need more time for one instalment, explore a{" "}
                    <a href="/services/developer-grace-period">
                      grace period request
                    </a>
                    .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section shell" id="checklist" tabIndex={-1}>
        <span className="eyebrow">Preparation checklist</span>
        <h2>What to review before committing</h2>
        <p className={styles.lead}>
          Have these records ready for the consultation. Keep documents,
          identity numbers and bank details out of the enquiry form.
        </p>
        <div className="takeaway-grid">
          {records.map((group) => (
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
          <h2>Common resale questions</h2>
          <p className={styles.lead}>
            <a
              className="text-link"
              href="/guides/sale-resale-consultation-checklist"
            >
              Sale and resale checklist{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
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
            <summary>What if I only have the SPA?</summary>
            <p>
              Start with the agreement and the dates you know. Make a note of
              what’s missing, such as a recent statement or the developer’s
              transfer instructions, so we can discuss what to request first.
            </p>
          </details>
          <details className="faq-item">
            <summary>Does project status tell me whether I can resell?</summary>
            <p>
              Use{" "}
              <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
                DLD’s Project Status Enquiry
              </a>{" "}
              to look up a Dubai project by name or number and check its
              reported completion percentage. That figure alone cannot confirm
              your unit’s registration or whether you can resell it.
            </p>
          </details>
          <details className="faq-item">
            <summary>How much must I pay before a transfer?</summary>
            <p>
              Check your SPA and ask the developer to confirm in writing whether
              a minimum paid amount, consent or a fee applies to your unit. Ask
              how any amount is calculated and which payments have been
              credited. PropExit cannot grant approval.
            </p>
          </details>
          <details className="faq-item">
            <summary>Does a planned resale change my payment deadline?</summary>
            <p>
              Do not assume a sale discussion or an enquiry changes a deadline.
              Check the notice and seek written confirmation of any change. If
              several instalments are difficult to meet, consider{" "}
              <a href="/services/payment-plan-restructuring">
                payment plan restructuring
              </a>
              . If you dispute the balance, explore{" "}
              <a href="/services/settlement-negotiation">
                settlement discussions
              </a>
              . Any agreement depends on the parties involved.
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
              <h2>Talk through your sale.</h2>
              <p>
                Tell us where things stand and which date matters most. Sale and
                resale is already selected on the enquiry form.
              </p>
              <Request id={service.id} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
