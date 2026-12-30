import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import styles from "./hub.module.css";

export const handoverSeo = {
  title: "Delayed Handover of Off-Plan Property in Dubai",
  description: "Review a delayed Dubai off-plan handover. Compare your SPA, extension notices and project progress, then prepare questions about your unit and appointment.",
};

const timeline = [
  ["Original contractual date", "Copy the handover date or calculation from the signed SPA. Record any agreed amendment separately so you can see what changed."],
  ["Extension notice, if any", "Note when the notice arrived, the reason given and the clause cited. Label the new date as proposed until you’ve checked the basis for the change."],
  ["Latest dated project update", "Record the source, reported progress and the date you checked it. Mark any forecast completion date as an estimate."],
  ["Unit appointment or actual handover", "Separate a suggested appointment from one confirmed in writing. If you’ve taken possession, record the actual date and keep the handover paperwork."],
];

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function HandoverPage({ service }: { service: (typeof services)[number] }) {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light"><span className="gold-rule" /> {service.category}</span>
          <h1>{service.title}</h1>
          <p>
            Is your Dubai off-plan handover approaching, moving again or already
            overdue? In a private consultation, we’ll compare the dates in your
            agreement with the developer’s notices and identify what you still
            need to know before you can plan your move.
          </p>
          <div className="button-row">
            <Request />
            <a className="button button--glass" href="#checklist">
              Records checklist <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell" id="situations">
        <div>
          <h2 id="stage-heading">Identify what has changed</h2>
          <p className={styles.lead}>
            Start with the signed sale and purchase agreement (SPA), any
            amendments and the most recent written update for your unit.
          </p>
          <p className={styles.hint}>Scroll across to see what to confirm next.</p>
          <div className={styles.scroll} tabIndex={0} role="region" aria-labelledby="stage-heading">
            <table aria-labelledby="stage-heading">
              <thead>
                <tr>
                  <th scope="col">Your situation</th>
                  <th scope="col">What to compare</th>
                  <th scope="col">What to confirm next</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">The contractual date has passed</th>
                  <td>Compare the SPA date with signed amendments, extension clauses and dated correspondence.</td>
                  <td>Ask the developer which date it is working to, what remains outstanding and when it expects to offer an appointment.</td>
                </tr>
                <tr>
                  <th scope="row">A notice proposes a revised date</th>
                  <td>Match the reason and period in the notice to the relevant clause and earlier updates.</td>
                  <td>Request the basis for the extension, how the new date was calculated and whether the developer expects a response.</td>
                </tr>
                <tr>
                  <th scope="row">The project shows complete but you’re still waiting</th>
                  <td>
                    Compare the published completion percentage in{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">Dubai Land Department’s Project Status Enquiry</a>{" "}
                    with the latest update for your unit.
                  </td>
                  <td>Ask whether the official completion certificate has been issued, which unit requirements remain and when you can collect the keys.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section process-section" id="timeline">
        <div className="shell">
          <h2>Build a handover timeline</h2>
          <p className={styles.lead}>
            Keep each date alongside its source. The effect of a claimed
            extension depends on the contract and the facts behind the notice.
          </p>
          <ol className="ready-grid" role="list">
            {timeline.map(([title, body], index) => (
              <li className="step" key={title}>
                <span className="step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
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
          {["Agreement, payments and unit", "Notices and appointments"].map((title, index) => (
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
          <h2>What a consultation can help clarify</h2>
          <p className={styles.lead}>
            We’ll organise your timeline and flag gaps in the written replies.
            Together we’ll decide what to ask first, whether it’s the basis for a
            revised date, a list of remaining conditions or a proposed appointment.
          </p>
          <div className="ready-grid">
            <div className="ready-card">
              <h3>Project progress and certification</h3>
              <p>
                Published progress describes construction across the development.
                Ask separately about the completion certificate issued by the
                competent authority.{" "}
                <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2010/Executive%20Council%20Resolution%20No.%20%286%29%20of%202010%20Approving%20the%20Implementing%20Bylaw%20of%20Law%20No.%20%2813%29%20of%202008.pdf">
                  Article 7 of Dubai Executive Council Resolution No. 6 of 2010 (PDF)
                </a>{" "}
                addresses handover and registration following project completion
                and certification, taking account of the purchaser’s fulfilment
                of contractual obligations.
              </p>
            </div>
            <div className="ready-card">
              <h3>Possession and registration</h3>
              <p>
                Keep the signed handover record and date you received the keys
                as evidence of physical handover. Check the registration record
                for your unit separately. For a missing initial sale certificate,
                see <a href="/services/non-registration">Non-Registration</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell faq-layout" id="questions">
        <div>
          <span className="eyebrow">Related guidance</span>
          <h2>Common handover questions</h2>
          <p className={styles.lead}>
            For a question about the project itself, see{" "}
            <a href="/services/development-consultations">Development Consultations</a>.
            If you have terms to propose to your developer, see{" "}
            <a href="/services/settlement-negotiation">Settlement Discussions</a>.
          </p>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>How can I check the development’s status?</summary>
            <p>
              Search by project name or number in{" "}
              <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">DLD’s Project Status Enquiry</a>.
              Save the result with the date you checked it and compare it with
              the developer’s latest message.
            </p>
          </details>
          <details className="faq-item">
            <summary>How should I respond to a revised handover date?</summary>
            <p>Keep the notice and note any response deadline. Ask which provision the developer relies on and whether the date is an estimate or a confirmed appointment. Seek advice on the wording before agreeing to a change.</p>
          </details>
          <details className="faq-item">
            <summary>What if the project shows 100% completion?</summary>
            <p>Ask for the completion certificate details and a written update on your unit. Find out whether an inspection, document or other step is still pending and who will arrange the appointment.</p>
          </details>
          <details className="faq-item">
            <summary>Does a delay change my payments or entitle me to a refund?</summary>
            <p>
              Payment changes, cancellation, refunds and compensation depend on
              the agreement, verified facts and applicable law. Keep tracking
              existing deadlines and seek advice on your circumstances. For an
              official enquiry, use{" "}
              <a href="https://dubailand.gov.ae/en/eservices/rvs-contractual-disputes-overview/rvs-contractual-disputes/">DLD’s Inquiries Concerning Contractual Disputes</a>.
            </p>
          </details>
        </div>
      </section>

      <section className="section cta-section">
        <div className="shell">
          <div className="cta-panel">
            <ScrollOrnament kind="prism" />
            <div className="cta-content">
              <span className="eyebrow eyebrow--light">Private consultations</span>
              <h2>Which handover date are you working towards?</h2>
              <p>Tell us the original date, the latest update and the question you need answered.</p>
              <Request />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
