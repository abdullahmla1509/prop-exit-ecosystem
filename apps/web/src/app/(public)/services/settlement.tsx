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
  title: "Dubai Off-Plan Settlement Negotiations",
  description:
    "Prepare for a settlement discussion with your Dubai developer. Check a disputed balance, compare counteroffers and review written terms before you agree.",
};

const scenarios = [
  {
    icon: FileText,
    title: "The balance looks wrong",
    body: "A payment is missing from the statement or a charge is unclear. We can help you match the figures to receipts and identify the amount you want the developer to explain.",
  },
  {
    icon: Layers3,
    title: "The developer has replied",
    body: "A lower figure may come with an earlier payment date or a new condition. Compare the full counteroffer with your proposal before deciding what you can accept.",
  },
  {
    icon: Handshake,
    title: "You’re weighing two outcomes",
    body: "You may want to continue the purchase on revised terms or discuss ending it by agreement. Set out what each option would mean for payments already made and commitments still open.",
  },
];

const stages = [
  [
    "Initial proposal",
    "Which balance do both sides recognise? What adjustment are you asking for, and what can you pay by each date?",
    "Keep the current schedule alongside your dated proposal. List disputed charges separately and save the exact version you send.",
  ],
  [
    "Counteroffer",
    "Has the total changed? Compare each payment date, charge and signing step. Check what you would need to do in return for any concession.",
    "Save the reply with the sender and date. Mark changed figures, new conditions and any reply deadline.",
  ],
  [
    "Conditional or in-principle reply",
    "Which approvals, payments or signatures are outstanding? Ask what would make the terms effective.",
    "Label the response as conditional. Record who must complete each step, by when and what evidence is needed.",
  ],
  [
    "Effective agreement",
    "Check the final wording, signatures, effective date and any conditions against the agreed version. Confirm what still has to be paid or done.",
    "Keep the final agreement and evidence that conditions were met. Record the new dates and any original obligations that continue.",
  ],
];

const records = [
  {
    title: "SPA and amendments",
    items: [
      "Have the sale and purchase agreement (SPA), unit reference, payment schedule and any signed changes ready.",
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
    "Agree what to propose",
    "Set out the outcome, amounts, dates and conditions you want to discuss. You approve the specific proposal and decide who may share it before anyone communicates it on your behalf.",
  ],
  [
    "Review the response",
    "Compare the developer’s reply with the version you approved. Flag changed terms, missing answers and any new deadline. Decide whether to seek clarification or approve a revised proposal.",
  ],
  [
    "Verify the written terms",
    "Check the parties, payment amounts and dates, any waivers or releases, conditions, required signatures and effective date. Identify obligations that continue. Seek qualified advice on unclear wording before signing.",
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
            Do you disagree with your developer’s figures or have a counteroffer
            to consider? PropExit helps off-plan purchasers organise the facts,
            compare terms and prepare a proposal they’re comfortable discussing.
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
          If both sides agree on the balance and only the timing is difficult,
          consider a{" "}
          <a href="/services/developer-grace-period">
            grace period for one instalment
          </a>{" "}
          or{" "}
          <a href="/services/payment-plan-restructuring">
            payment plan restructuring for several instalments
          </a>
          .
        </p>
      </section>
      <section className="section process-section" id="stages">
        <div className="shell">
          <span className="eyebrow">Compare versions</span>
          <h2 id="stages-heading">Where does the discussion stand?</h2>
          <p className={styles.lead}>
            Keep your existing obligations and any notice deadlines visible
            while you compare offers. The outcome depends on what both parties
            agree, the contract and any applicable procedure.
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
        <h2>Prepare the facts and records</h2>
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
          <h2>From consultation to written terms</h2>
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
              What if I receive a reply while discussions are open?
            </summary>
            <p>
              Save the full message and attachments. Check whether it
              acknowledges your request, asks for more information or changes
              the offer. If it says “approved in principle”, ask what remains
              outstanding and who must confirm it.
            </p>
          </details>
          <details className="faq-item">
            <summary>How do I compare two counteroffers?</summary>
            <p>
              Put each version in a separate column. Add up the payments and
              charges, then compare the first due date, largest payment and any
              conditions attached to a reduction. Ask what each proposed waiver
              or release covers.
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
              <h2>Talk through your proposal.</h2>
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
