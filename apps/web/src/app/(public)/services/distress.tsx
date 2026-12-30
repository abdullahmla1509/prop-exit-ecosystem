import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import styles from "./hub.module.css";

export const distressSeo = {
  title: "Distress Deal Consultations for Dubai Off-Plan Buyers",
  description: "Facing an off-plan payment or notice in Dubai? Compare resale, extra time, revised instalments and settlement discussions, and see what records to prepare.",
};

const options = [
  ["One instalment is due soon", "How much is due? When could you pay it, and could you still meet the next instalment?", "Developer Grace Periods", "developer-grace-period"],
  ["Several instalments look difficult", "Compare the current amounts and dates with a schedule you could maintain through handover.", "Payment Rescheduling", "payment-plan-restructuring"],
  ["You’re considering an off-plan resale", "Check the unit’s registration record, outstanding payments and transfer terms. Could a transfer fit the time available?", "Resale Consultations", "sale-resale-consultation"],
  ["You dispute a balance or received a notice", "Match the amount claimed to your receipts. Identify the sender, the action requested and any deadline before discussing terms.", "Settlement Discussions", "settlement-negotiation"],
];

const records = [
  ["Signed agreement and amendments", "Keep the signed sale and purchase agreement (SPA) with any later changes. Mark the clauses about payments, notices and transfers."],
  ["Instalment schedule and latest statement", "Mark the next instalment and list overdue amounts separately. Note the date of the statement you’re using."],
  ["Receipts and balances", "Match each receipt to a statement entry. Flag disputed sums separately and note why you disagree, such as a payment missing from the statement."],
  ["Unit and registration details", "Gather the project name, building, unit number and any provisional registration certificate or reference for your unit."],
  ["Developer communications", "Keep the original messages and attachments. For a notice, record the sender, issue and receipt dates, delivery method and stated deadline."],
];

const stepTitles = [
  "Identify the pressing date or issue",
  "Review documents, obligations and options",
  "Confirm what each option requires",
  "Agree the next step",
];

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function DistressPage({ service }: { service: (typeof services)[number] }) {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light"><span className="gold-rule" /> Property Consultations</span>
          <h1>{service.title}</h1>
          <p>
            If your circumstances have changed, a Dubai off-plan payment is approaching
            or a notice has arrived, start with what’s due and when. In a private
            consultation, we’ll help you assess whether to explore a resale or
            discuss different payment terms with your developer.
          </p>
          <div className="button-row">
            <Request />
            <a className="button button--glass" href="#checklist">
              Preparation checklist <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell" id="options">
        <h2 id="options-heading">Which option fits your situation?</h2>
        <p className={styles.lead}>
          Use these questions to choose a starting point. What’s possible depends
          on your contract, the records, the parties involved and the applicable procedures.
        </p>
        <p className={styles.hint}>Scroll across to find the related consultation.</p>
        <div className={styles.scroll} role="region" aria-labelledby="options-heading" tabIndex={0}>
          <table aria-labelledby="options-heading">
            <thead>
              <tr>
                <th scope="col">Situation</th>
                <th scope="col">What to check first</th>
                <th scope="col">Related consultation</th>
              </tr>
            </thead>
            <tbody>
              {options.map(([situation, check, label, slug]) => (
                <tr key={slug}>
                  <th scope="row">{situation}</th>
                  <td>{check}</td>
                  <td><a href={"/services/" + slug}>{label}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.lead}>
          Considering a transfer?{" "}
          <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2008/Law%20No.%20%2813%29%20of%202008.pdf#page=2">
            Article 3 of Dubai’s Interim Property Register law (PDF)
          </a>{" "}
          covers registration of dealings in off-plan units. Ask which registration
          steps apply to your unit before relying on a resale to meet a payment date.
        </p>
      </section>

      <section className="section ready-section" id="checklist" tabIndex={-1}>
        <div className="shell">
          <h2>Prepare the records</h2>
          <p className={styles.lead}>
            Start with what you have. Summarise the issue and key dates in the
            enquiry form. Keep documents, identity numbers and bank details out
            of the form and have your records ready for the consultation.
          </p>
          <div className="ready-grid">
            {records.map(([title, body]) => (
              <div className="ready-card" key={title}>
                <h3>{title}</h3>
                <ul><li><Check size={17} aria-hidden="true" /><span>{body}</span></li></ul>
              </div>
            ))}
            <div className="ready-card">
              <h3>Check project progress separately</h3>
              <p>
                Use{" "}
                <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
                  Dubai Land Department’s Project Status Enquiry
                </a>{" "}
                for development details and reported completion. Check your unit
                registration against its own records and your balance against
                the developer’s statement and receipts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="shell">
          <h2>From review to next step</h2>
          <ol className="ready-grid" role="list">
            {service.details.map((body, index) => (
              <li className="step" key={body}>
                <span className="step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{stepTitles[index]}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <p className="notice">
            Keep tracking your original payment and notice deadlines while discussions
            are pending. Don’t assume a request has changed what you owe or when it’s due.
          </p>
        </div>
      </section>

      <section className="section shell faq-layout" id="questions">
        <div>
          <span className="eyebrow">Related guidance</span>
          <h2>Common questions</h2>
          <p className={styles.lead}>
            <a className="text-link" href="/guides/developer-payment-notice-checklist">Developer payment notice checklist</a>
          </p>
          <a className="text-link" href="/guides/sale-resale-consultation-checklist">Sale and resale checklist</a>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>What if I can’t find all my documents?</summary>
            <p>Start with the next due date, the latest statement and any notice. Tell us which records are missing so we can identify what to request first.</p>
          </details>
          <details className="faq-item">
            <summary>What should I record when a notice arrives?</summary>
            <p>
              Save the original and proof of delivery. Note who sent it, the date,
              how and when you received it, the action requested and the stated deadline.
            </p>
            <p>
              A developer’s reminder or private discussion is distinct from the
              formal Dubai Land Department notice process for off-plan non-performance
              under{" "}
              <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%2819%29%20of%202020%20Amending%20Law%20No.%20%2813%29%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.pdf#page=2">
                Article 11 as amended by Dubai Law No. 19 of 2020 (PDF)
              </a>. If the status or deadline is unclear, seek prompt legal advice on the document.
            </p>
          </details>
          <details className="faq-item">
            <summary>Should I ask for more time or a revised schedule?</summary>
            <p>If a later date for one payment would leave the next one manageable, discuss a short extension. If several dates would still be difficult, prepare a revised schedule showing what you could pay and when.</p>
          </details>
        </div>
      </section>

      <section className="section cta-section">
        <div className="shell">
          <div className="cta-panel">
            <ScrollOrnament kind="prism" />
            <div className="cta-content">
              <span className="eyebrow eyebrow--light">Private consultations</span>
              <h2>What’s the next date you need to meet?</h2>
              <p>Tell us about the payment, notice or proposed resale and the decision you’re facing. Choose “Initial consultation” if you’re unsure where to start.</p>
              <Request />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
