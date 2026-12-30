import { ArrowDown, ArrowUpRight, Check, FileSearch, MapPin, Layers3 } from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import styles from "./hub.module.css";

export const nonRegistrationSeo = {
  title: "Non-Registration of Dubai Off-Plan Property",
  description: "Missing your Dubai off-plan registration certificate? Check what to ask the developer, how to follow up on an application and which SPA details to compare.",
};

const records = [
  {
    icon: FileSearch,
    title: "Signed agreement",
    body: "Your sale and purchase agreement (SPA) sets out the agreed terms. Use the signed version and amendments to identify the buyer and unit.",
  },
  {
    icon: Layers3,
    title: "Application reference",
    body: "A filing reference helps you trace an application. Ask which submission it identifies and whether a decision has been issued.",
  },
  {
    icon: MapPin,
    title: "Provisional registration e-certificate",
    body: "This is the record issued for the initial registration. Compare the buyer and unit details on the certificate with the signed SPA.",
  },
];

const steps = [
  ["Review the SPA and available evidence", "We’ll help you put the agreement, application updates and any certificate in date order."],
  ["Identify what is missing or inconsistent", "Pinpoint the gap, such as a missing filing reference, or write down the two versions of a unit number."],
  ["Confirm the relevant source or contact", "The developer can explain what it submitted. Dubai Land Department (DLD) can confirm the official record or the applicable enquiry procedure."],
  ["Agree the next step", "Decide what to request in writing, who to contact and when to follow up. Keep tracking any existing deadlines while you wait."],
];

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function NonRegistrationPage({ service }: { service: (typeof services)[number] }) {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light"><span className="gold-rule" /> {service.category}</span>
          <h1>{service.title}</h1>
          <p>
            Signed for a Dubai off-plan unit but still waiting for registration
            information? In a private consultation, we’ll help you review missing,
            delayed or inconsistent records and prepare a specific question for
            the developer or Dubai Land Department (DLD).
          </p>
          <div className="button-row">
            <Request />
            <a className="button button--glass" href="#checklist">
              Records checklist <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell" id="records">
        <div className="section-heading"><h2>Start with the record you have</h2></div>
        <div className="takeaway-grid">
          {records.map(({ icon: Icon, title, body }) => (
            <article className="takeaway-card" key={title}>
              <span className="takeaway-icon"><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <p className={styles.lead}>
          The developer submits the initial sale through Oqood using{" "}
          <a href="https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale">DLD’s initial sale registration service</a>.
          DLD lists the provisional registration e-certificate as the output.
          A missing copy alone doesn’t establish that the unit is unregistered.
        </p>
        <p className={styles.lead}>
          <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2008/Law%20No.%20%2813%29%20of%202008.pdf#page=2">
            Article 3 of Dubai’s Interim Property Register law (PDF)
          </a>{" "}
          covers the recording of off-plan dealings. For your purchase, look
          for the record of the sale of your specific unit. Registration of
          the overall project and a title deed for a completed property are
          separate records.
        </p>
      </section>

      <section className="section process-section" id="situations">
        <div className="shell">
          <h2 id="stage-heading">Which situation applies?</h2>
          <p className={styles.hint}>Scroll across to see what to confirm next.</p>
          <div className={styles.scroll} tabIndex={0} role="region" aria-labelledby="stage-heading">
            <table aria-labelledby="stage-heading">
              <thead>
                <tr>
                  <th scope="col">What you have</th>
                  <th scope="col">What to check</th>
                  <th scope="col">Next step</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Signed SPA, no certificate received</th>
                  <td>Look for a submission confirmation or certificate email. Check which email address the developer used.</td>
                  <td>Ask the developer for the written filing status and reference. If a certificate has been issued, request a copy.</td>
                </tr>
                <tr>
                  <th scope="row">Application reference, status unclear</th>
                  <td>Confirm the reference relates to your unit’s initial sale and ask when the developer submitted it.</td>
                  <td>
                    For a submitted registration application covered by the service,
                    use{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/procedure-status-enquiry-overview/">DLD’s Application Status Enquiry</a>.
                    If you can’t find a result, ask the developer or DLD which
                    reference and enquiry channel apply.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Buyer or unit details differ</th>
                  <td>Compare the buyer’s full name, project, building and unit number with the signed SPA and amendments.</td>
                  <td>Ask the developer to check the submitted details. If the issued record differs, ask DLD how to clarify the discrepancy.</td>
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
          Bring what you have to the discussion. Use the enquiry form for a
          brief description and relevant dates. Keep private documents,
          identity numbers and bank details out of the form.
        </p>
        <div className="ready-grid">
          {["Agreement, unit and payments", "Registration and follow-up"].map((title, index) => (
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
          <p className={styles.lead}>
            We’ll organise the records with you and help you decide what to ask.
            The developer and DLD provide the filing and registration confirmations.
          </p>
          <ol className="ready-grid" role="list">
            {steps.map(([title, body], index) => (
              <li className="step" key={title}>
                <span className="step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section shell faq-layout" id="questions">
        <div>
          <span className="eyebrow">Related guidance</span>
          <h2>Questions about your registration</h2>
          <p className={styles.lead}>
            Still reviewing the purchase terms? See{" "}
            <a href="/services/off-plan-consultations">Off-Plan Consultations</a>.
          </p>
          <p>
            For questions about registration of the development as a whole, see{" "}
            <a href="/services/development-consultations">Development Consultations</a>.
          </p>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>What should I ask if no e-certificate has arrived?</summary>
            <p>Ask the developer whether the initial sale was submitted, on what date and under which reference. If it was completed, ask where the certificate was sent and how to obtain another copy.</p>
          </details>
          <details className="faq-item">
            <summary>How do I check an existing application?</summary>
            <p>
              Confirm that you have the DLD application reference rather than
              an internal booking number. Use the{" "}
              <a href="https://dubailand.gov.ae/en/eservices/procedure-status-enquiry-overview/">DLD status enquiry</a>{" "}
              if it covers your application. Save the dated result with the developer’s latest reply.
            </p>
          </details>
          <details className="faq-item">
            <summary>What if my name or unit number differs from the SPA?</summary>
            <p>Note the exact wording on each record and check whether an amendment explains the difference. Ask the developer for written clarification and confirm any correction procedure with DLD.</p>
          </details>
        </div>
      </section>

      <section className="section cta-section">
        <div className="shell">
          <div className="cta-panel">
            <ScrollOrnament kind="prism" />
            <div className="cta-content">
              <span className="eyebrow eyebrow--light">Private consultations</span>
              <h2>Which record are you waiting for?</h2>
              <p>Tell us what you received, what’s still unclear and whether you have a deadline. Keep personal documents out of the enquiry form.</p>
              <Request />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
