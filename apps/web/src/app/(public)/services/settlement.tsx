import {
  ArrowDown,
  ArrowUpRight,
  Check,
  FileText,
  Layers3,
  Handshake,
} from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { deadlineNote, type services } from "@/lib/content";
import type { optionalRecords } from "@/lib/editorial";
import styles from "./hub.module.css";

export const settlementSeo = {
  title: "Settlement Discussions for Dubai Off-Plan Buyers",
  description:
    "Prepare for settlement discussions with your Dubai developer. Reconcile disputed charges, compare counteroffers and check when written terms take effect.",
};

const scenarios = [
  {
    icon: FileText,
    title: "The balance looks wrong",
    body: "A payment is missing from the statement or a charge is unclear. We can help you match the figures to receipts and identify the amount you want the developer to explain.",
  },
  {
    icon: Layers3,
    title: "The counteroffer has conditions",
    body: "A lower figure may come with an earlier payment date or a new condition. Compare the full counteroffer with your proposal before deciding what you can accept.",
  },
  {
    icon: Handshake,
    title: "Continue or end the purchase?",
    body: "You may want to continue the purchase on revised terms or discuss ending it by agreement. Set out what each option would mean for payments already made and commitments still open.",
  },
];

const stages = [
  [
    "Proposal",
    "Which balance do both sides recognise? What adjustment are you asking for, and what can you pay by each date?",
    "Keep the current schedule alongside your dated proposal. List disputed charges separately and save the exact version you send.",
  ],
  [
    "Counteroffer",
    "Compare the new total, payment dates, charges and signing steps with the proposal. Check what you would need to do in return for any concession.",
    "Save the reply with the sender and date. Mark changed figures, new conditions and any reply deadline.",
  ],
  [
    "Conditional acceptance or agreement in principle",
    "Which approvals, payments or signatures are outstanding? Ask what would make the terms effective.",
    "Label the response as conditional. Record who must complete each step, by when and what evidence is needed.",
  ],
  [
    "Confirmed effective agreement",
    "Check the final wording, signatures, effective date and any conditions against the agreed version. Confirm what still has to be paid or done.",
    "Keep the final agreement and evidence that conditions were met. Record the new dates and any original obligations that continue.",
  ],
];

const records = [
  {
    title: "SPA and amendments",
    items: [
      "Gather your signed sale and purchase agreement (SPA), amendments, unit reference and current payment schedule.",
      "Mark the terms relevant to the disagreement. Write down the outcome you want and what you would need to clarify before accepting it.",
    ],
  },
  {
    title: "Payment ledger and receipts",
    items: [
      "Match each payment to a receipt and an entry on the developer’s latest statement. Flag missing credits or duplicate charges.",
      "Separate amounts both parties recognise from disputed amounts. For each difference, note the figure, your reason and the record that supports it.",
    ],
  },
  {
    title: "Notices and delivery details",
    items: [
      "Keep each complete notice with the envelope, email or delivery record. Note the sender, issue date, delivery method and date received.",
      "Record the action requested and the stated deadline. Keep formal notices separate from routine reminders and negotiation messages.",
    ],
  },
  {
    title: "Proposals and correspondence",
    items: [
      "Put earlier offers, replies and attachments in date order. Keep the original versions so you can trace when a term changed.",
      "Summarise phone calls and list points still awaiting written confirmation. Identify who made each offer and who was asked to approve it.",
    ],
  },
];

const steps = [
  [
    "Reconcile the facts",
    "Tell us the issue and nearest deadline in your enquiry. During the consultation, we’ll compare the timeline, ledger and correspondence to identify what both sides accept and what remains open.",
  ],
  [
    "Approve the specific proposal",
    "Decide what to propose and who may receive it. Before we contact anyone on your behalf, you approve the exact wording, amounts, dates and conditions and authorise the contact.",
  ],
  [
    "Review the response or counteroffer",
    "Compare the developer’s reply with the version you approved. Flag changed terms, missing answers and any new deadline. Decide whether to seek clarification or approve a revised proposal.",
  ],
  [
    "Verify written terms and when they take effect",
    "Check the parties and required signatures, payments and dates, any waivers or releases and remaining obligations. Confirm the effective date and how each condition will be verified. Seek qualified advice on unclear wording before signing.",
  ],
];

function Request({ id }: { id: string }) {
  return (
    <a className="button button--primary" href={"/consultation?service=" + id}>
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function SettlementPage({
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
            Questioning a charge or weighing a developer’s counteroffer on a
            Dubai off-plan purchase? In a private consultation, we’ll help you
            check the balance, compare terms and prepare a proposal to continue
            or end the purchase by agreement.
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
            <span className="eyebrow">Your priorities</span>
            <h2>When a settlement discussion may help</h2>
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
          If you agree on the balance and only need more time, see{" "}
          <a href="/services/developer-grace-period">Developer Grace Periods</a>{" "}
          for one instalment or{" "}
          <a href="/services/payment-plan-restructuring">Payment Rescheduling</a>{" "}
          for several.
        </p>
      </section>
      <section className="section process-section" id="stages">
        <div className="shell">
          <span className="eyebrow">Compare versions</span>
          <h2 id="stages-heading">Compare the status of the terms</h2>
          <p className={styles.lead}>
            Keep your existing obligations and any notice deadlines visible
            while you compare offers. What you can agree depends on the facts,
            your contract and the terms both parties accept.
          </p>
          <p className="notice">{deadlineNote}</p>
          <p className={styles.hint}>Scroll across to see what to record.</p>
          <div
            className={styles.scroll}
            role="region"
            aria-labelledby="stages-heading"
            tabIndex={0}
          >
            <table aria-labelledby="stages-heading">
              <thead>
                <tr>
                  <th scope="col">Stage</th>
                  <th scope="col">What to verify</th>
                  <th scope="col">What to record</th>
                </tr>
              </thead>
              <tbody>
                {stages.map(([stage, verify, record]) => (
                  <tr key={stage}>
                    <th scope="row">{stage}</th>
                    <td>{verify}</td>
                    <td>{record}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section shell" id="checklist" tabIndex={-1}>
        <span className="eyebrow">Preparation checklist</span>
        <h2>Prepare the facts and documents</h2>
        <p className={styles.lead}>
          Keep these records ready for the consultation. Leave documents,
          identity numbers and bank details out of the enquiry form.
        </p>
        <div className="ready-grid">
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
          <span className="eyebrow">How PropExit helps</span>
          <h2>From consultation to effective terms</h2>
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
          <h2>Settlement questions</h2>
          <p className={styles.lead}>
            <a href="/guides/developer-payment-notice-checklist">
              What to check in a developer payment notice
            </a>
          </p>
          <p className={styles.lead}>
            If your disagreement is between a buyer and seller under the
            Unified Sale Contract, see{" "}
            <a href="/services/form-f-disputes">Form F Disputes</a>.
          </p>
          {resources.map((r) => (
            <p key={r.id}>
              <a href={r.path}>{r.copy.title}</a>
            </p>
          ))}
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>Which documents should I bring first?</summary>
            <p>
              Start with the SPA, latest statement and the document closest to
              the issue. For a missing payment, bring the receipt. For a
              conditional offer, bring the full reply and the proposal it refers
              to.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              What does “approved in principle” mean for my proposal?
            </summary>
            <p>
              Keep the reply with the exact proposal it refers to. Ask which
              approvals, signatures or payments are still required, who must
              complete each step and when. Record the reply as conditional
              while those points remain open.
            </p>
          </details>
          <details className="faq-item">
            <summary>How should I respond to a counteroffer?</summary>
            <p>
              Compare the reply with your proposal line by line. Add up payments and
              charges, then compare the first due date, largest payment and any
              conditions attached to a reduction. Ask what each proposed waiver
              or release covers before deciding what to accept or query.
            </p>
          </details>
          <details className="faq-item">
            <summary>What happens to deadlines while we negotiate?</summary>
            <p>
              Keep working from the current payment dates and any notice
              deadlines. Don’t assume a private discussion changes them. If a
              formal notice arrives, review it separately and seek qualified
              advice promptly if its effect is unclear.
            </p>
          </details>
          <details className="faq-item">
            <summary>Does signing mean the new terms take effect immediately?</summary>
            <p>
              Check the effective date and any conditions in the signed version.
              For example, a draft might link a waiver to receipt of a payment.
              Ask how the parties will confirm that step and which obligations
              continue in the meantime. If the effect is unclear, seek advice
              on the document and your circumstances.
            </p>
          </details>
          <details className="faq-item">
            <summary>How does Dubai Land Department mediation differ?</summary>
            <p>
              A private exchange of offers is separate from the formal Dubai
              off-plan non-performance procedure in{" "}
              <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%2819%29%20of%202020%20Amending%20Law%20No.%20%2813%29%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.pdf#page=2">
                Dubai Law No. 19 of 2020 amending Article 11 (PDF)
              </a>
              . Where that procedure applies, Dubai Land Department (DLD) serves
              notice and may mediate where possible. If that mediation leads to
              an amicable settlement, the purchaser and developer must sign it
              as an addendum to the off-plan sale agreement.
            </p>
            <p>
              For official information about a contractual dispute, use{" "}
              <a href="https://dubailand.gov.ae/en/eservices/rvs-contractual-disputes-overview/rvs-contractual-disputes/">
                DLD’s contractual dispute enquiry service
              </a>
              .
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
              <h2>Discuss your proposed terms.</h2>
              <p>
                Tell us what you want to resolve, whether you’ve received a
                reply and which deadline comes first.
              </p>
              <Request id={service.id} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
