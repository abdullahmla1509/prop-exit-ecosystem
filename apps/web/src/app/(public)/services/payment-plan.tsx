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
  title: "Dubai Off-Plan Payment Plan Restructuring",
  description:
    "Compare your current Dubai off-plan instalments with a revised schedule, account for arrears and prepare a written proposal to discuss with your developer.",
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
        Find your sale and purchase agreement (SPA), amendments and current
        schedule. Mark fixed dates and construction milestones separately.
      </>,
      <>
        For a Dubai project, use{" "}
        <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
          DLD’s Project Status Enquiry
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
        payments and ask for a breakdown of any charges.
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
    "Reconcile the current schedule",
    "Keep a dated copy labelled “Current”. Check the outstanding balance against your receipts and ask the developer to explain any difference before using it as your starting figure.",
  ],
  [
    "Prepare a feasible proposal",
    "Label your second schedule “Proposed”. Explain why the dates need to change, show where each deferred amount moves and check that later instalments still fit. Keep a copy of what you send.",
  ],
  [
    "Review the developer’s response",
    "Compare the reply line by line with both schedules. Ask for the affected instalments, revised dates, amounts, charges and conditions in writing. Record any counteroffer separately.",
  ],
  [
    "Confirm the effective terms",
    "Check what each party must do, whether the conditions have been met and when the changes take effect under your agreement. Only then mark the revised schedule “Effective” and update your calendar. Retain the earlier versions.",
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
            Worried about meeting several off-plan instalments? PropExit can
            help you work out what you still owe, compare payment dates and
            prepare a realistic proposal to discuss with your developer.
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
            <h2>When a revised schedule may help</h2>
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
          If only one payment needs a little more time, consider a{" "}
          <a href="/services/developer-grace-period">
            developer grace period request
          </a>
          . If you dispute the balance or want to resolve wider disagreements
          about the terms, explore{" "}
          <a href="/services/settlement-negotiation">settlement negotiations</a>
          .
        </p>
      </section>
      <section className="section process-section" id="comparison">
        <div className="shell">
          <span className="eyebrow">Illustrative example</span>
          <h2 id="comparison-heading">Compare the two schedules</h2>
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
                  <th scope="col">Instalment timing</th>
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
            The buyer moves AED 15,000 from Month 1 and AED 5,000 from Month 2
            into Month 3. That doubles the final payment from AED 20,000 to AED
            40,000. Before proposing this change, check what will make that
            larger payment possible.
          </p>
        </div>
      </section>
      <section className="section shell" id="checklist" tabIndex={-1}>
        <span className="eyebrow">Preparation checklist</span>
        <h2>Prepare the figures and records</h2>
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
          <h2>From proposal to revised terms</h2>
          <p className={styles.lead}>
            Your developer may accept, decline or suggest different terms. Keep
            existing deadlines visible throughout the discussion.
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
          <h2>Payment plan questions</h2>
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
              it alongside future payments. Review any formal notice promptly
              and separately from the proposal.
            </p>
            <p>
              For Dubai off-plan purchases,{" "}
              <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%2819%29%20of%202020%20Amending%20Law%20No.%20%2813%29%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.pdf#page=2">
                Dubai Law No. 19 of 2020 amending Article 11 (PDF)
              </a>{" "}
              describes a formal procedure involving Dubai Land Department
              (DLD). A routine reminder alone does not establish that this
              procedure applies. Seek qualified advice if the status of a notice
              is unclear.
            </p>
          </details>
          <details className="faq-item">
            <summary>How do I compare charges?</summary>
            <p>
              Ask for an itemised calculation for each schedule. Separate the
              remaining purchase price from existing and proposed charges. Check
              when each charge would fall due and compare the overall totals as
              well as the monthly amounts.
            </p>
          </details>
          <details className="faq-item">
            <summary>What if the developer offers different terms?</summary>
            <p>
              Check the largest revised payment, the effective date and any
              conditions before accepting. Ask for missing terms in writing. For
              an official enquiry about a contractual dispute in Dubai, use{" "}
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
