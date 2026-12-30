import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
  Check,
  FileText,
  Layers3,
} from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { deadlineNote, type services } from "@/lib/content";
import type { optionalRecords } from "@/lib/editorial";
import styles from "./hub.module.css";
import plan from "./payment-plan.module.css";

export const paymentPlanSeo = {
  title: "Payment Rescheduling for Dubai Off-Plan Buyers",
  description:
    "Compare Dubai off-plan instalments, reconcile arrears and prepare a payment rescheduling proposal. See what to confirm before revised terms take effect.",
};

const example = [
  { current: 40000, proposed: 25000 },
  { current: 40000, proposed: 35000 },
  { current: 20000, proposed: 40000 },
];
const aed = (amount: number) => "AED " + amount.toLocaleString("en-GB");

const scenarios = [
  {
    icon: CalendarClock,
    title: "Several dates are too close",
    body: "List what you can pay on each date. Check whether moving one instalment would leave you short when the next one falls due.",
  },
  {
    icon: FileText,
    title: "You’re already behind",
    body: "Separate the overdue balance from upcoming payments. A catch-up amount may look manageable until you add the next scheduled instalment.",
  },
  {
    icon: Layers3,
    title: "Your cash flow has changed",
    body: "If income arrives later or less often, compare the dates funds should be available with the dates in your agreement. Flag any amount that depends on uncertain income.",
  },
];

const records = [
  {
    title: "Agreement and schedule",
    items: [
      <>
        Find your signed sale and purchase agreement (SPA), amendments and current
        schedule. Mark fixed dates and construction milestones separately.
      </>,
      <>
        For a Dubai project, use{" "}
        <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
          Dubai Land Department’s Project Status Enquiry
        </a>{" "}
        to check reported progress. Confirm the applicable milestone and billing
        terms from your SPA and developer records.
      </>,
    ],
  },
  {
    title: "Statement and receipts",
    items: [
      <>
        Match each receipt to a credit on the latest statement. Flag missing
        payments. Ask for an itemised breakdown of charges and mark any
        disputed entries separately.
      </>,
      <>
        Separate amounts already paid, overdue sums and future instalments.
        Check whether the stated balance already includes arrears before adding
        them.
      </>,
    ],
  },
  {
    title: "Notices and key dates",
    items: [
      <>
        Keep formal notices separate from routine reminders and negotiation
        emails. Record the sender, date, delivery method and deadline shown on
        each notice.
      </>,
      <>
        Mark the next payment, any response deadline and key handover dates on
        the same calendar.
      </>,
    ],
  },
  {
    title: "Proposed dates and amounts",
    items: [
      <>
        Write a proposed amount and date beside each affected instalment. Show
        how you would catch up on any arrears.
      </>,
      <>
        Add up the revised amounts. Check the largest payment against the funds
        you expect to have available that month.
      </>,
    ],
  },
];

const steps = [
  [
    "Reconcile the schedule",
    "Keep a dated copy labelled “Current”. Check the outstanding balance against your receipts and ask the developer to explain any difference before using it as your starting figure.",
  ],
  [
    "Prepare a proposal",
    "Label your second schedule “Proposed”. Explain why the dates need to change, show where each deferred amount moves and check that later instalments still fit. Keep a copy of what you send.",
  ],
  [
    "Review the response",
    "Compare the reply line by line with both schedules. Ask for the affected instalments, revised due dates, amounts, charges, waivers and conditions in writing. Record any counteroffer separately.",
  ],
  [
    "Confirm effective revised terms",
    "Confirm the effective date in writing. Check what each party must do and whether all conditions have been met. Only then mark the revised schedule “Effective” and update your calendar. Retain the earlier versions.",
  ],
];

function Request({ id }: { id: string }) {
  return (
    <a className="button button--primary" href={"/consultation?service=" + id}>
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function PaymentPlanPage({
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
            If several instalments on your Dubai off-plan purchase are becoming
            difficult to meet, we’ll help you check the balance, compare dates
            and amounts, and prepare a proposal to discuss with your developer.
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
            <span className="eyebrow">Review your commitments</span>
            <h2>When to discuss rescheduling</h2>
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
          For a short delay on one instalment, see{" "}
          <a href="/services/developer-grace-period">Developer Grace Periods</a>.
          If you dispute the balance or want to discuss broader terms, see{" "}
          <a href="/services/settlement-negotiation">Settlement Discussions</a>.
        </p>
      </section>
      <section className="section process-section" id="comparison">
        <div className="shell">
          <span className="eyebrow">Illustrative example</span>
          <h2 id="comparison-heading">Current schedule and proposed schedule</h2>
          <p className={styles.lead}>
            This example assumes a fixed balance of AED 100,000 and no
            additional charges. The proposal is pending. Keep following the
            current schedule until revised terms are confirmed and take effect.
          </p>
          <p className={styles.hint}>Scroll across to compare the amounts.</p>
          <div
            className={styles.scroll}
            role="region"
            aria-labelledby="comparison-heading"
            tabIndex={0}
          >
            <table className={plan.schedule}>
              <caption>
                Illustrative three-month payment schedule in AED
              </caption>
              <thead>
                <tr>
                  <th scope="col">Instalment</th>
                  <th scope="col">Current schedule</th>
                  <th scope="col">Proposed schedule</th>
                </tr>
              </thead>
              <tbody>
                {example.map(({ current, proposed }, i) => (
                  <tr key={i}>
                    <th scope="row">Month {i + 1}</th>
                    <td>{aed(current)}</td>
                    <td>{aed(proposed)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td>
                    {aed(example.reduce((sum, row) => sum + row.current, 0))}
                  </td>
                  <td>
                    {aed(example.reduce((sum, row) => sum + row.proposed, 0))}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className={styles.lead}>
            The proposal shifts AED 20,000 into Month 3 — AED 15,000 from Month 1
            and AED 5,000 from Month 2. That doubles the final payment from
            AED 20,000 to AED 40,000. What funds would cover that larger payment?
          </p>
        </div>
      </section>
      <section className="section shell" id="checklist" tabIndex={-1}>
        <span className="eyebrow">Preparation checklist</span>
        <h2>Prepare the payment records</h2>
        <p className={styles.lead}>
          Have these records ready for your consultation. Keep documents,
          identity numbers and bank details out of the enquiry form.
        </p>
        <div className="ready-grid">
          {records.map((group) => (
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
      <section className="section process-section" id="process">
        <div className="shell">
          <span className="eyebrow">Working with your developer</span>
          <h2>From proposal to effective terms</h2>
          <p className={styles.lead}>
            We can help you prepare a request and, with your approval, discuss it
            with the developer. The developer may accept, decline or suggest
            different terms.
          </p>
          <p className="notice">{deadlineNote}</p>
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
          <h2>Payment rescheduling questions</h2>
          <p className={styles.lead}>
            <a href="/guides/revise-developer-payment-plan">
              What a revised payment proposal should include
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
            <summary>Can I ask to change several instalments at once?</summary>
            <p>
              Yes. Show each proposed change alongside the existing amount and
              date. Include unchanged instalments so the developer can see how
              the full balance would be paid. Any change depends on the
              agreement and the developer’s response.
            </p>
          </details>
          <details className="faq-item">
            <summary>What if an instalment is already overdue?</summary>
            <p>
              Show it separately with its original due date, payments credited
              and the amount still outstanding. Explain how you propose to cover
              it alongside future payments. Review any formal notice promptly and track its deadline
              separately while you negotiate.
            </p>
            <p>
              For Dubai off-plan purchases,{" "}
              <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%2819%29%20of%202020%20Amending%20Law%20No.%20%2813%29%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.pdf#page=2">
                Dubai Law No. 19 of 2020 amending Article 11 (PDF)
              </a>{" "}
              describes a formal notice procedure involving Dubai Land Department
              (DLD) and possible mediation. A routine reminder or a private
              rescheduling discussion alone does not establish that this
              procedure applies. Seek qualified advice if the status of a notice
              is unclear.
            </p>
          </details>
          <details className="faq-item">
            <summary>How do I account for additional charges?</summary>
            <p>
              Ask for an itemised calculation for each schedule. Separate the
              remaining purchase price from existing and proposed charges. Check
              when each charge would fall due. Ask for any waiver and its
              conditions in writing before including it in your comparison.
            </p>
          </details>
          <details className="faq-item">
            <summary>What if the developer offers different terms?</summary>
            <p>
              Save the counterproposal separately. Compare each due date and
              amount with your original schedule and your request. Check the
              largest payment against your expected funds and ask for any
              missing terms in writing. For
              an official enquiry about a contractual dispute in Dubai, use{" "}
              <a href="https://dubailand.gov.ae/en/eservices/rvs-contractual-disputes-overview/rvs-contractual-disputes/">
                DLD’s contractual dispute enquiry service
              </a>
              .
            </p>
          </details>
          <details className="faq-item">
            <summary>When should I start using the revised schedule?</summary>
            <p>
              Check the written agreement for the effective date, the instalments
              covered and any conditions you must satisfy first. If the next
              payment falls before that date, ask the developer to confirm its
              amount and due date in writing. Keep the current schedule in view
              until the revised terms take effect.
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
              <h2>Talk through your payment plan.</h2>
              <p>
                Tell us which instalments are difficult to meet and when the
                next payment is due. We can help you compare options before you
                approach your developer.
              </p>
              <Request id={service.id} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
