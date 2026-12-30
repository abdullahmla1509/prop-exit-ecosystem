import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import styles from "./hub.module.css";

export const formFSeo = {
  title: "Form F Disputes in Dubai for Buyers and Sellers",
  description: "Review a stalled Dubai property transfer, a financing condition or a disputed deposit. See which Form F terms, dates and records to bring to a consultation.",
};

const steps = [
  ["Review the signed terms", "We’ll help you locate the relevant clause and read it alongside the special conditions and any signed addenda."],
  ["Build the transaction timeline", "Put the original transfer date, lender replies, notices and appointments in order. Keep proposed changes separate from agreed extensions."],
  ["Identify the disputed condition or payment", "Set out what each party says happened. Match each point to a document and flag any missing confirmation."],
  ["Discuss what to verify and the next step", "Decide what to ask for in writing, who can confirm it and whether a discussion with the other party would help. Any supported contact needs your approval."],
];

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function FormFPage({ service }: { service: (typeof services)[number] }) {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light"><span className="gold-rule" /> {service.category}</span>
          <h1>{service.title}</h1>
          <p>
            Has your Dubai property transfer stalled? If you’re a buyer or seller
            facing an unmet condition, a missed appointment or a disputed deposit,
            we’ll help you compare the signed terms with what happened and decide
            what to clarify next.
          </p>
          <div className="button-row">
            <Request />
            <a className="button button--glass" href="#checklist">
              Records checklist <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell" id="agreement">
        <h2>Identify the agreement and the issue</h2>
        <p className={styles.lead}>
          The Unified Sale Contract, commonly called Form F, records the sale terms
          agreed between the buyer and seller. Start with the signed electronic
          contract, its addenda and any written extensions. Mark the condition,
          payment or date you disagree about.
        </p>
        <div className="ready-grid">
          <div className="ready-card">
            <h3>Buyer, seller or broker?</h3>
            <p>
              The{" "}
              <a href="https://dubailand.gov.ae/media/i31iv1n0/real_estate_brokerage_practice_guide_2024.pdf#page=7">DLD/RERA guide to Contracts A, B and F (PDF)</a>{" "}
              distinguishes Form F from the seller’s marketing agreement with
              the brokerage (A) and the buyer’s agreement with the broker (B).
              Check which agreement contains the promise in question.
            </p>
          </div>
          <div className="ready-card">
            <h3>Buying directly from a developer?</h3>
            <p>
              For a developer-led off-plan purchase, check the sale and purchase
              agreement (SPA) with the developer. If that’s the document you need
              to review, see <a href="/services/off-plan-consultations">Off-Plan Consultations</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section process-section" id="situations">
        <div className="shell">
          <h2 id="stage-heading">What happened and what should you check?</h2>
          <p className={styles.hint}>Scroll across to see what to confirm next.</p>
          <div className={styles.scroll} tabIndex={0} role="region" aria-labelledby="stage-heading">
            <table aria-labelledby="stage-heading">
              <thead>
                <tr>
                  <th scope="col">Situation</th>
                  <th scope="col">What to review</th>
                  <th scope="col">What to confirm next</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Financing fell through or the valuation was low</th>
                  <td>Compare the signed financing or valuation wording with the lender’s dated decision, valuation and messages.</td>
                  <td>Does the clause cover this outcome? Check what evidence or notice it calls for, who should receive it and when.</td>
                </tr>
                <tr>
                  <th scope="row">A transfer appointment was missed or clearance is outstanding</th>
                  <td>Compare the agreed deadline and written extensions with the appointment, clearance requests and each party’s replies.</td>
                  <td>Ask the transfer office what remains outstanding. Record who took each step and whether both parties confirmed another date.</td>
                </tr>
                <tr>
                  <th scope="row">A deposit or security cheque is disputed</th>
                  <td>Check the receipt, who holds the funds or cheque, the signed release terms and any written instructions.</td>
                  <td>Request written confirmation of custody and any action already taken. Return or forfeiture depends on the signed terms, the facts and applicable law.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section shell" id="checklist" tabIndex={-1}>
        <span className="eyebrow">Preparation checklist</span>
        <h2>Prepare the records</h2>
        <p className={styles.lead}>
          Start with what you have. Summarise the issue and dates in the enquiry
          form. Keep documents, identity numbers and bank details out of the form
          and have your records ready for the discussion.
        </p>
        <div className="ready-grid">
          {["Contract, dates and payments", "Correspondence and transfer evidence"].map((title, index) => (
            <div className="ready-card" key={title}>
              <h3>{title}</h3>
              <ul>
                {service.details.slice(index * 3, index * 3 + 3).map(item => (
                  <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="shell">
          <h2>How the consultation works</h2>
          <ol className="ready-grid" role="list">
            {steps.map(([title, body], index) => (
              <li className="step" key={title}>
                <span className="step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <h3>Which route fits the next step?</h3>
          <p className={styles.lead}>
            <strong>Completing the sale.</strong> If the parties are ready to
            transfer, check the applicable process and documents through{" "}
            <a href="https://dubailand.gov.ae/en/eservices/property-sale-registration">Dubai Land Department’s Property Sale Registration service</a>.
          </p>
          <p className={styles.lead}>
            <strong>Exploring an agreement.</strong> The{" "}
            <a href="https://dubailand.gov.ae/media/i31iv1n0/real_estate_brokerage_practice_guide_2024.pdf#page=13">DLD/RERA guide to amicable settlement for Contract F (PDF)</a>{" "}
            describes a broker-assisted request through Trakheesi when the
            parties agree to participate. Ask your broker to confirm current
            availability for your transaction. A meeting may help the parties
            discuss a resolution, but an agreement is voluntary.
          </p>
          <p className={styles.lead}>
            <strong>Considering a formal dispute.</strong> You can submit a question
            through{" "}
            <a href="https://dubailand.gov.ae/en/eservices/rvs-contractual-disputes-overview/rvs-contractual-disputes/">DLD’s Inquiries Concerning Contractual Disputes</a>.
            This is an information channel. For advice on formal proceedings,
            remedies or deadlines, consult a qualified lawyer about your specific contract.
          </p>
        </div>
      </section>

      <section className="section shell faq-layout" id="questions">
        <div>
          <span className="eyebrow">Related guidance</span>
          <h2>Common Form F questions</h2>
          <p className={styles.lead}>
            If the main question is whether a transfer can proceed, see{" "}
            <a href="/services/sale-resale-consultation">Resale Consultations</a>{" "}
            and the <a href="/guides/sale-resale-consultation-checklist">sale and resale checklist</a>.
          </p>
          <p>
            For a separate dispute over a developer balance or proposed terms,
            see <a href="/services/settlement-negotiation">Settlement Discussions</a>.
          </p>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>What if my mortgage was declined?</summary>
            <p>Find the exact financing condition in Form F or its addenda. Compare the lender’s written reason and decision date with the events covered by the condition. Keep proof of any notice you sent.</p>
          </details>
          <details className="faq-item">
            <summary>The transfer date passed. Was an extension agreed?</summary>
            <p>Start with the original deadline. Put the proposed date beside each party’s response and any signed amendment. If the replies are unclear, ask for written confirmation and seek advice on the effect of the correspondence.</p>
          </details>
          <details className="faq-item">
            <summary>What should I gather for a deposit dispute?</summary>
            <p>Keep the receipt, payment or cheque record, custody acknowledgement and signed release conditions together. Include messages asking for release or return and any response from the holder. Leave bank details out of the enquiry form.</p>
          </details>
        </div>
      </section>

      <section className="section cta-section">
        <div className="shell">
          <div className="cta-panel">
            <ScrollOrnament kind="prism" />
            <div className="cta-content">
              <span className="eyebrow eyebrow--light">Private consultations</span>
              <h2>Where did the sale stall?</h2>
              <p>Tell us whether you’re buying or selling, the point in dispute and the next date you need to meet.</p>
              <Request />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
