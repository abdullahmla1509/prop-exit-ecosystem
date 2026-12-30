import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, FileText, Landmark } from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { deadlineNote } from "@/lib/content";
import { publicMetadata } from "@/lib/public-seo";
import styles from "../services/hub.module.css";
import processStyles from "./process.module.css";

export const metadata: Metadata = publicMetadata({
  path: "/how-it-works",
  title: "How a Dubai Property Consultation Works",
  description:
    "Follow your PropExit enquiry from confirmation to consultation. See which records to prepare, what we review and when you approve a developer proposal.",
});

const steps = [
  [
    "Send an enquiry",
    "Choose a topic and enter your name and email. A short summary and any important dates help us understand your question. Once your request is received, the confirmation shows a PropExit reference. Keep it for follow-up.",
  ],
  [
    "Confirm the scope and gather records",
    "We clarify the decision you face and which records would help. Before any further work, we explain who would provide it, what it covers, the fees and what authority is needed.",
  ],
  [
    "Review the situation together",
    "We compare the dates, amounts and terms in the records you have. If an offer differs from a draft agreement or a receipt is missing from a statement, we identify what to check and with whom.",
  ],
  [
    "Agree the next step",
    "You decide what to do with the review. You might ask for a missing term in writing, check a transfer condition or work with us on a payment proposal to discuss with your developer.",
  ],
];

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export default function Process() {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light">
            <span className="gold-rule" /> How it works
          </span>
          <h1>From your first question to a practical next step</h1>
          <p>
            Tell us what you’re deciding about a Dubai property or developer
            payment. We’ll help you work through the records you have, spot
            what’s missing and decide which questions to ask before you commit.
          </p>
          <div className="button-row">
            <Request />
            <a className="button button--glass" href="#prepare">
              See what to prepare <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="shell section" id="process" data-scroll-section>
        <div className="section-heading">
          <div>
            <span className="eyebrow">Four steps</span>
            <h2>Your consultation from start to finish</h2>
          </div>
        </div>
        <ScrollOrnament kind="progress" />
        <ol className={`ready-grid ${processStyles.steps}`} role="list">
          {steps.map(([title, body], index) => (
            <li key={title} className={`takeaway-card ${processStyles.step}`}>
              <span className="takeaway-icon" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section process-section" id="prepare" tabIndex={-1}>
        <div className="shell">
          <span className="eyebrow">Before the consultation</span>
          <h2 id="records">What to prepare for your situation</h2>
          <p className={styles.lead}>
            Start with what you have. Note any missing records so we can discuss
            which ones to request first. If we need copies, we’ll explain how to
            share them securely.
          </p>
          <p className={styles.hint}>
            Scroll across to find the relevant service.
          </p>
          <div
            className={styles.scroll}
            role="region"
            aria-labelledby="records"
            tabIndex={0}
          >
            <table aria-labelledby="records">
              <thead>
                <tr>
                  <th scope="col">You are looking to</th>
                  <th scope="col">Useful records to have ready</th>
                  <th scope="col">Where to start</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Buy a property</th>
                  <td>
                    The offer, reservation terms, draft sale and purchase
                    agreement and proposed instalment dates.
                  </td>
                  <td>
                    <a href="/services/off-plan-consultations">
                      Off-Plan Consultations
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Sell or resell</th>
                  <td>
                    Your contract, registration or title evidence where
                    applicable, remaining balance and written transfer
                    conditions.
                  </td>
                  <td>
                    <a href="/services/sale-resale-consultation">
                      Sale and resale consultations
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Discuss developer payments</th>
                  <td>
                    The current schedule, latest balance statement, receipts and
                    any notice with its issue date and stated deadline.
                  </td>
                  <td>
                    Explore a{" "}
                    <a href="/services/developer-grace-period">
                      grace period for one payment
                    </a>
                    , a{" "}
                    <a href="/services/payment-plan-restructuring">
                      revised schedule
                    </a>{" "}
                    or{" "}
                    <a href="/services/settlement-negotiation">
                      settlement discussions
                    </a>
                    .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={styles.lead}>
            Keep identity numbers, bank details and private documents out of the
            enquiry form. The <a href="/privacy">pilot privacy notice</a>{" "}
            explains what the form saves and who can review it.
          </p>
        </div>
      </section>

      <section className="shell section" id="review">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Your decisions</span>
            <h2>During the review and after it</h2>
          </div>
        </div>
        <div className="takeaway-grid">
          <article className="takeaway-card">
            <h3>What applies today?</h3>
            <p>
              We can match receipts to a statement or compare a proposed resale
              date with an instalment. Keep current payment dates and any notice
              deadlines visible while questions are open.
            </p>
          </article>
          <article className="takeaway-card">
            <h3>What would you propose?</h3>
            <p>
              For a payment change, we can help you set out specific amounts and
              dates. Before anyone contacts the developer on your behalf, you
              approve that exact proposal and confirm who may share it.
            </p>
          </article>
          <article className="takeaway-card">
            <h3>What has taken effect?</h3>
            <p>
              Compare any counteroffer with your proposal. Check the agreed
              amounts, dates, charges, conditions and effective date in writing.
              Keep following your existing obligations until a change takes
              effect.
            </p>
          </article>
        </div>
        <p className={`notice ${processStyles.reminder}`}>{deadlineNote}</p>
      </section>

      <section className="section process-section" id="official-records">
        <div className="shell">
          <div className="section-heading">
            <h2>Checking official records in Dubai</h2>
          </div>
          <div className="ready-grid">
            <article className="takeaway-card">
              <span className="takeaway-icon">
                <Landmark size={20} aria-hidden="true" />
              </span>
              <h3>Checking a development</h3>
              <p>
                Use Dubai Land Department’s{" "}
                <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
                  Project Status Enquiry
                </a>{" "}
                for project details and the reported completion percentage. For
                a construction-linked instalment, check your own contract and
                unit records to see which milestone applies.
              </p>
            </article>
            <article className="takeaway-card">
              <span className="takeaway-icon">
                <FileText size={20} aria-hidden="true" />
              </span>
              <h3>Following up on an application</h3>
              <p>
                If you’ve already submitted an eligible real estate registration
                or disposition application to Dubai Land Department (DLD), use{" "}
                <a href="https://dubailand.gov.ae/en/eservices/procedure-status-enquiry-overview/">
                  DLD’s Application Status Enquiry
                </a>{" "}
                to check its progress. Your PropExit reference identifies only
                your consultation request with us.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="shell section faq-layout" id="questions">
        <div>
          <span className="eyebrow">Common questions</span>
          <h2>Before you start</h2>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>Can I enquire before I have all the paperwork?</summary>
            <p>
              Yes. Tell us which decision you face and the nearest date that
              matters. If you only have an offer or a reminder, mention that in
              the brief summary.
            </p>
          </details>
          <details className="faq-item">
            <summary>Where do I flag a formal notice deadline?</summary>
            <p>
              Choose the relevant developer payment topic. Select “Yes” when
              asked whether you received a formal notice, then enter the
              deadline shown on it. If you’re unsure, describe the message and
              date in the summary. You can also use “Other important deadline”.
            </p>
          </details>
          <details className="faq-item">
            <summary>
              Does sending an enquiry authorise contact with my developer?
            </summary>
            <p>
              No. The reference confirms receipt of your enquiry. You review the
              specific proposal and decide who may communicate it before any
              supported contact takes place.
            </p>
          </details>
          <a className="text-link" href="/faq">
            More questions and answers{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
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
              <h2>Start with your question.</h2>
              <p>
                Share the decision ahead of you and any deadline you’re working
                towards.
              </p>
              <div className="button-row">
                <Request />
                <a className="button button--glass" href="/services">
                  Compare services <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
