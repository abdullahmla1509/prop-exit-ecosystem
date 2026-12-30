import { ArrowDown, ArrowUpRight, Check, FileSearch, MapPin, Layers3 } from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import type { services } from "@/lib/content";
import styles from "./hub.module.css";

export const developmentSeo = {
  title: "Property Development Consultations in Dubai",
  description: "Planning a Dubai development or changing an existing project? Organise your plot records and identify what to confirm with the authority or project team.",
};

const scenarios = [
  {
    icon: MapPin,
    title: "You’re considering a plot",
    body: "You have a location and a proposed use. We can help you identify which planning information you have and what to ask the authority responsible for the plot.",
  },
  {
    icon: FileSearch,
    title: "You’ve inherited a project file",
    body: "A folder contains applications, drawings and replies. Sort issued approvals from requests still awaiting a decision and identify which drawing each reply refers to.",
  },
  {
    icon: Layers3,
    title: "The design has changed",
    body: "Compare the proposed change with the latest plans on file. List what your appointed consultant needs to assess and what the master developer or authority needs to confirm.",
  },
];

const steps = [
  ["Identify the project stage", "Start with the plot, your role and the decision you face. Is this an early proposal, an application in progress or a change to an existing project?"],
  ["Review the available records", "Match each reference and dated reply to the relevant plan. Separate issued documents from drafts and pending applications."],
  ["List the missing confirmations", "Write down what remains unclear, from the status of an application to a technical question for your appointed professional."],
  ["Agree the next step and who will confirm it", "Choose the first question to send, who will send it and which authority, master developer or professional can answer it."],
];

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function DevelopmentPage({ service }: { service: (typeof services)[number] }) {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light"><span className="gold-rule" /> {service.category}</span>
          <h1>{service.title}</h1>
          <p>
            If you own land or are involved in a Dubai development, we’ll help
            you organise the project records and decide what to ask next.
            Start with the plot, what you want to do and where the project stands.
          </p>
          <div className="button-row">
            <Request />
            <a className="button button--glass" href="#checklist">
              Preparation checklist <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell" id="situations">
        <div className="section-heading"><h2>When a consultation can help</h2></div>
        <div className="takeaway-grid">
          {scenarios.map(({ icon: Icon, title, body }) => (
            <article className="takeaway-card" key={title}>
              <span className="takeaway-icon"><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-section" id="stages">
        <div className="shell">
          <h2 id="stage-heading">Identify your project stage</h2>
          <p className={styles.lead}>
            First establish which authority covers your plot. If you’re unsure,
            ask the master developer or your appointed consultant who handles
            planning and building permits for that location.
          </p>
          <p className={styles.hint}>Scroll across to see what to confirm next.</p>
          <div className={styles.scroll} tabIndex={0} role="region" aria-labelledby="stage-heading">
            <table aria-labelledby="stage-heading">
              <thead>
                <tr>
                  <th scope="col">Project stage</th>
                  <th scope="col">Useful records</th>
                  <th scope="col">What to confirm next</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Early plot and planning review</th>
                  <td>Plot number, location plan, proposed use and any planning information.</td>
                  <td>
                    For areas under Dubai Development Authority (DDA) jurisdiction,
                    plot owners, their representatives and master developers can request
                    area data through{" "}
                    <a href="https://dda.gov.ae/en/planning-development/master-planning/copy-of-planning-data">DDA’s Copy of Planning Data</a>.
                    Ask the relevant authority separately about permits for the proposed work.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Approvals or project registration</th>
                  <td>Issued permits, application references, dated plans and the developer’s registration correspondence.</td>
                  <td>
                    Confirm permit status with the issuing authority. For an off-plan
                    project, ask the development company whether it has used{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/register-project/">Dubai Land Department’s Register Project service</a>.
                    This lets eligible development companies register a project and open
                    an escrow account for off-plan sales.
                  </td>
                </tr>
                <tr>
                  <th scope="row">An existing project or change</th>
                  <td>Project number, latest progress update and drawings showing the proposed change.</td>
                  <td>
                    Check published details and completion percentage through{" "}
                    <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">DLD’s Project Status Enquiry</a>.
                    Ask your appointed professional to assess the change and the
                    responsible authority to confirm any further approvals.
                  </td>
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
          {["The plot and proposal", "Your role and the decision"].map((title, index) => (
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
            PropExit helps you prepare the enquiry. The responsible authorities
            decide on approvals and registration. Qualified professionals carry
            out technical assessments.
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
          <h2>Common project questions</h2>
          <p className={styles.lead}>
            If your main concern is a missed date for receiving your unit,
            see <a href="/services#delayed-handover">Delayed Handover</a>.
          </p>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>Can I start with incomplete records?</summary>
            <p>Yes. Share the location, your role and the decision you need to make. Mention any missing plans or references so we can prioritise what to look for.</p>
          </details>
          <details className="faq-item">
            <summary>Where can I check planning or project information?</summary>
            <p>
              For proposed use or permit questions, start with the authority
              responsible for the plot. For published progress on an existing
              development, use the project name or number in the{" "}
              <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">DLD Project Status Enquiry</a>.
            </p>
          </details>
          <details className="faq-item">
            <summary>Does project registration confirm my unit is registered?</summary>
            <p>
              Project registration concerns the development as a whole.
              For an individual off-plan purchase, ask the developer for the
              initial sale registration reference or certificate for your unit.
              If you’re missing that confirmation, see{" "}
              <a href="/services#non-registration">Non-Registration</a>.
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
              <h2>What do you need to confirm?</h2>
              <p>Tell us about the project, its current stage and the question holding up your next decision.</p>
              <Request />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
