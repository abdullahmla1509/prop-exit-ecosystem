import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
  Check,
  FileText,
  Clock3,
} from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { deadlineNote, type services } from "@/lib/content";
import type { optionalRecords } from "@/lib/editorial";
import styles from "./hub.module.css";

export const graceSeo = {
  title: "Developer Grace Periods for Dubai Off-Plan Buyers",
  description:
    "Need more time for one Dubai off-plan instalment? Check the amount due, propose a payment date and learn what to confirm in the developer’s written reply.",
};

const scenarios = [
  {
    icon: Clock3,
    title: "Funds are delayed",
    body: "A transfer you expected hasn’t arrived. Check when the funds will be available and allow time for the payment to reach the developer before proposing a date.",
  },
  {
    icon: CalendarClock,
    title: "One instalment is approaching",
    body: "Your next instalment falls due before payday. Identify the amount due and the first date you could pay it while still covering the following instalment.",
  },
  {
    icon: FileText,
    title: "A reminder has arrived",
    body: "Match the reminder to the instalment on your statement. If it’s overdue, check which payments have been credited and propose a date for the remaining amount.",
  },
];

const checklist = [
  {
    title: "Contract and unit",
    items: [
      <>
        Find your signed sale and purchase agreement (SPA), any amendments, the project
        name and your unit reference. Check where the contract says to send
        requests.
      </>,
      <>
        If construction progress matters, use{" "}
        <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
          Dubai Land Department’s Project Status Enquiry
        </a>{" "}
        for project details and reported progress. Check the milestone that
        triggers payment against your SPA, schedule and developer records.
      </>,
    ],
  },
  {
    title: "Balance and dates",
    items: [
      <>
        Compare the current payment schedule with the latest balance statement
        and receipts. Mark the instalment amount, outstanding balance and
        current due date.
      </>,
      <>
        Write down the date you can realistically pay, why you need the extra
        time and how you would cover the next instalment.
      </>,
    ],
  },
  {
    title: "Messages and notices",
    items: [
      <>
        Keep the developer’s emails, reminders, formal notices and your replies
        in date order. For each notice, record the sender, issue date, delivery
        method, date received and stated deadline.
      </>,
      <>
        List questions about partial payments, charges or later instalments.
        Mark anything discussed by phone that still needs written confirmation.
      </>,
    ],
  },
];

const steps = [
  [
    "Verify the current due date",
    "Record the instalment amount and current due date from your agreed schedule. Keep any notice deadline alongside it as a separate entry. If the dates in your records differ, ask the developer to reconcile them.",
  ],
  [
    "Prepare the written request",
    "Identify the unit, amount and current due date. Explain why you need more time and give a specific requested date. Ask for a written reply. Save the message, submission date and any reference number.",
  ],
  [
    "Record the developer’s response",
    "Keep the reply and its date. Mark the request as pending if you only have an acknowledgement. If the developer declines, record that decision. If the reply is conditional, list each condition and its deadline.",
  ],
  [
    "Verify any effective revised terms",
    "Ask for written confirmation of the instalment covered, revised due date, effective date and any conditions or charges. Check whether other payments change. Compare the reply with your SPA and update your calendar once the change takes effect.",
  ],
];

function Request({ id }: { id: string }) {
  return (
    <a className="button button--primary" href={"/consultation?service=" + id}>
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function GracePage({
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
            <span className="gold-rule" /> {service.category}
          </span>
          <h1>{service.title}</h1>
          <p>
            Is one instalment on your Dubai off-plan purchase approaching or
            overdue? We’ll help you check what’s outstanding, choose a realistic
            payment date and prepare a written request for your developer.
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
            <span className="eyebrow">Payment timing</span>
            <h2>When a grace-period request may help</h2>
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
        <p className={styles.lead}>
          A grace period depends on the developer’s response, your contract and
          the procedure that applies to your purchase.
        </p>
        <p className="notice">{deadlineNote}</p>
      </section>
      <section className="section process-section" id="options">
        <div className="shell">
          <span className="eyebrow">Compare support</span>
          <h2 id="options-heading">Choose the relevant payment conversation</h2>
          <p className={styles.hint}>
            Scroll across to compare consultation options.
          </p>
          <div
            className={styles.scroll}
            role="region"
            aria-labelledby="options-heading"
            tabIndex={0}
          >
            <table aria-labelledby="options-heading">
              <thead>
                <tr>
                  <th scope="col">Situation</th>
                  <th scope="col">What to check first</th>
                  <th scope="col">Relevant service</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">You need a short extension for one instalment</th>
                  <td>
                    Can you pay on the proposed date and still meet the next
                    instalment?
                  </td>
                  <td>
                    <a href="#checklist">{service.title}</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Several payments look difficult</th>
                  <td>
                    Which amounts and dates would you need to change across the
                    remaining schedule?
                  </td>
                  <td>
                    <a href="/services/payment-plan-restructuring">Payment Rescheduling</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">You dispute the balance or want to settle</th>
                  <td>
                    Where do the statements and receipts differ? What terms
                    would resolve the issue?
                  </td>
                  <td>
                    <a href="/services/settlement-negotiation">Settlement Discussions</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={styles.lead}>
            <strong>Formal notice received?</strong> Record the sender, notice
            date, delivery method, date received and stated deadline. Review it
            separately from your payment request using the{" "}
            <a href="/guides/developer-payment-notice-checklist">
              developer payment notice checklist
            </a>
            .
          </p>
        </div>
      </section>
      <section className="section shell" id="checklist" tabIndex={-1}>
        <span className="eyebrow">Preparation checklist</span>
        <h2>Prepare your request</h2>
        <p className={styles.lead}>
          Have these records ready for the consultation. Keep documents,
          identity numbers and bank details out of the enquiry form.
        </p>
        <div className="takeaway-grid">
          {checklist.map((group) => (
            <div className="ready-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item, i) => (
                  <li key={i}>
                    <Check size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="section process-section" id="tracking">
        <div className="shell">
          <span className="eyebrow">From request to decision</span>
          <h2>Track the request and response</h2>
          <p className={styles.lead}>
            Keep these three dates separate. While the request is pending,
            keep tracking the current due date and any notice deadline.
          </p>
          <dl className="takeaway-grid">
            <div className="takeaway-card">
              <dt>
                <strong>Current due date</strong>
              </dt>
              <dd>
                Copy it from the agreed schedule. Keep it visible while you
                wait.
              </dd>
            </div>
            <div className="takeaway-card">
              <dt>
                <strong>Requested date</strong>
              </dt>
              <dd>
                Enter the date you requested. Label it pending until you have a
                decision.
              </dd>
            </div>
            <div className="takeaway-card">
              <dt>
                <strong>Confirmed revised date</strong>
              </dt>
              <dd>
                Record the date confirmed in writing. Note when the change takes
                effect and any conditions you must meet first.
              </dd>
            </div>
          </dl>
          <ol className="ready-grid" role="list">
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
          <h2>Grace period questions</h2>
          {resources.map((r) => (
            <p key={r.id} className={styles.lead}>
              <a href={r.path}>{r.copy.title}</a>
            </p>
          ))}
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>What should I say in the request?</summary>
            <p>
              Identify the unit and instalment. State the amount and current due
              date, explain the delay and give a requested date you can meet. If you can pay part now, ask how the developer
              would apply it and what would remain due.
            </p>
          </details>
          <details className="faq-item">
            <summary>What if I’m still waiting for a reply?</summary>
            <p>
              Follow up through the agreed channel with your reference number.
              An acknowledgement confirms receipt only. Ask when to expect a
              decision and keep tracking the current payment and notice deadlines.
            </p>
          </details>
          <details className="faq-item">
            <summary>How do I handle a reminder or formal notice?</summary>
            <p>
              Keep the full message and proof of delivery. Review any notice
              separately from your request. A routine reminder alone does not
              establish that the formal Dubai off-plan procedure applies.{" "}
              <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%2819%29%20of%202020%20Amending%20Law%20No.%20%2813%29%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.pdf#page=1">
                Dubai Law No. 19 of 2020, Article 11 amendment (PDF)
              </a>{" "}
              describes a formal notice procedure for purchaser non-performance
              involving Dubai Land Department
              (DLD). If you’re unsure what you received, seek qualified advice
              promptly and keep any stated deadline in view.
            </p>
            <p>
              For an official enquiry about a contractual dispute, use{" "}
              <a href="https://dubailand.gov.ae/en/eservices/rvs-contractual-disputes-overview/rvs-contractual-disputes/">
                DLD’s contractual dispute enquiry service
              </a>
              . Send any extension request separately to your developer.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              What if the next instalment will also be difficult?
            </summary>
            <p>
              Write down what you could pay on each remaining date. If moving
              one payment leaves a shortfall on another, see{" "}
              <a href="/services/payment-plan-restructuring">Payment Rescheduling</a>{" "}
              to compare revised dates and amounts across several instalments.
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
              <h2>Talk through your payment date.</h2>
              <p>
                Tell us whether the instalment is upcoming or overdue and flag
                any notice deadline. We can review the dates with you before you
                approach the developer.
              </p>
              <Request id={service.id} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
