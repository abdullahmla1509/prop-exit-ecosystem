import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { ConsultationCta, ServiceGrid } from "@/components/service-ui";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { catalogue } from "@/lib/service-catalogue";
import { steps } from "@/lib/content";
import { publicMetadata } from "@/lib/public-seo";
import styles from "./hub.module.css";

export const metadata: Metadata = publicMetadata({
  path: "/services",
  title: "Dubai Property Consultations & Payment Support",
  description:
    "Compare Dubai property consultations for off-plan purchases, resale, developer payments, project delays and Form F disputes. See what to prepare.",
});

const choices = {
  "distress-deals": ["Financial pressure is affecting a deal.", "Urgent dates, amounts due and any offer"],
  development: ["I have a project question.", "Project name, current stage and the decision ahead"],
  "non-registration": ["Registration is still unconfirmed.", "Application date, reference and correspondence"],
  "delayed-handover": ["My handover date has slipped.", "Agreed date and latest project update"],
  "form-f-disputes": ["We disagree about a Form F term.", "Signed agreement, disputed clause and relevant messages"],
  "sale-resale": [
    "I want to sell or resell a property.",
    "Ownership or contract details, unpaid instalments and target transfer date",
  ],
  purchase: [
    "I’m considering an off-plan purchase before signing.",
    "Proposed terms, deposit and payment dates",
  ],
  "grace-period": [
    "I need more time for one instalment.",
    "Amount due, deadline and a realistic payment date",
  ],
  "payment-plan": [
    "Several payments will be hard to meet.",
    "Current schedule and amounts you could pay on revised dates",
  ],
  settlement: [
    "I disagree with the balance or want to propose a settlement.",
    "Statement, payment receipts and the terms you want to discuss",
  ],
};

const preparation = [
  {
    title: "Selling or buying",
    items: [
      <>
        For a sale, note what you still owe and when you hope to transfer. Use
        the{" "}
        <a href="/guides/sale-resale-consultation-checklist">
          sale and resale checklist
        </a>
        .
      </>,
      <>
        For a purchase, separate the amount due at signing from later payments.
        Review the{" "}
        <a href="/guides/property-purchase-consultation-checklist">
          purchase checklist
        </a>
        .
      </>,
      <>
        For a completed property in Dubai, check the documents listed by Dubai
        Land Department (DLD) for{" "}
        <a href="https://dubailand.gov.ae/en/eservices/property-sale-registration">
          property sale registration
        </a>
        .
      </>,
      <>
        For an off-plan purchase, look up the project name or number in{" "}
        <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
          DLD’s Project Status Enquiry
        </a>{" "}
        to check the reported completion percentage.
      </>,
    ],
  },
  {
    title: "Discussing developer payments",
    items: [
      <>
        Keep the latest statement and payment schedule together. Mark any
        difference between the balance shown and your receipts.
      </>,
      <>
        If you received a notice, record when it arrived and the response date.
        Follow the{" "}
        <a href="/guides/developer-payment-notice-checklist">
          payment notice checklist
        </a>
        .
      </>,
      <>
        For a short delay, write down the earliest date you could pay and
        whether the next instalment would still be manageable.
      </>,
      <>
        If several dates need to change, compare the old and proposed amounts
        side by side. See{" "}
        <a href="/guides/revise-developer-payment-plan">
          what to include in a revised payment proposal
        </a>
        .
      </>,
    ],
  },
  {
    title: "Checking project progress",
    items: [
      "Note the project name, unit and any registration reference.",
      "Compare the original handover date with the latest written update.",
    ],
  },
  {
    title: "Discussing a disagreement",
    items: [
      "Mark the disputed terms in Form F or the relevant agreement.",
      "List key messages, receipts, response dates and the outcome you want to discuss.",
    ],
  },
];

const questions = [
  [
    "What if I’m considering a resale because a payment is due?",
    "If you want to check whether a transfer is practical, start with a resale consultation. If the immediate question is how to meet the instalment, choose payment support. Include both dates in your enquiry.",
  ],
  [
    "Can I enquire before I have all the paperwork?",
    "Yes. Describe the decision, share the dates you know and mention any missing records. Keep the documents you have ready for the discussion.",
  ],
  [
    "Does asking for more time change my deadline?",
    "No. An enquiry or a request for extra time does not pause a deadline. Keep the original schedule in view and ask the developer to confirm any agreed change in writing.",
  ],
];

export default function ServicesPage() {
  return (
    <div className={styles.hub}>
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light">
            <span className="gold-rule" /> Dubai property services
          </span>
          <h1>Which property service fits your situation?</h1>
          <p>
            Compare options for an off-plan purchase, resale or developer payment.
            You can also discuss project delays, registration concerns, Form F disputes and settlements.
          </p>
          <div className={styles.shortcuts}>
            {catalogue.map(group => <a key={group.id} href={"#" + group.id}>{group.label}</a>)}
          </div>
          <div className="button-row">
            <a className="button button--primary" href="#compare">
              Compare services <ArrowDown size={17} />
            </a>
            <a className="button button--glass" href="/consultation">
              Request a consultation <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      {catalogue.map(group => (
        <section className={"section shell " + styles.category} id={group.id} key={group.id}>
          <h2>{group.label}</h2>
          <p className={styles.lead}>{group.description}</p>
          <ServiceGrid items={group.items} />
        </section>
      ))}
      <section id="compare" className="section ready-section">
        <div className="shell">
          <span className="eyebrow">Compare services</span>
          <h2 id="comparison">Choose a starting point</h2>
          <p className={styles.hint}>Scroll across to see what to prepare.</p>
          <div
            className={styles.scroll}
            tabIndex={0}
            role="region"
            aria-labelledby="comparison"
          >
            <table aria-labelledby="comparison">
              <thead>
                <tr>
                  <th scope="col">Your situation</th>
                  <th scope="col">Service</th>
                  <th scope="col">What to prepare</th>
                </tr>
              </thead>
              {catalogue.map(group => (
                <tbody key={group.id}>
                  <tr><th colSpan={3} scope="rowgroup">{group.label}</th></tr>
                  {group.items.map((service) => {
                    const [situation, prepare] = choices[service.id];
                    return (
                      <tr key={service.id}>
                        <th scope="row">{situation}</th>
                        <td>
                          <a href={service.href}>
                            {service.label}
                          </a>
                        </td>
                        <td>{prepare}</td>
                      </tr>
                    );
                  })}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>
      <section className="section process-section" id="process">
        <div className="shell">
          <div className="section-heading">
            <h2>What to expect</h2>
            <a className="text-link" href="/how-it-works">
              How consultations work <ArrowUpRight size={17} />
            </a>
          </div>
          <ol className="steps-grid" role="list">
            {steps.map((step, index) => (
              <li className="step" key={step.title}>
                <span aria-hidden="true" className="step-number">
                  0{index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>
                  {index === 0
                    ? "Submit an enquiry with your topic, contact details and any deadlines. Mention the question you want to settle during the consultation."
                    : step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section shell" id="prepare">
        <div className="section-heading">
          <h2>Prepare for a consultation</h2>
        </div>
        <div className="ready-grid">
          {preparation.map((group) => (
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
      <section className="section ready-section" id="questions">
        <div className="shell faq-layout">
          <h2>Common questions</h2>
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question} className="faq-item">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
            <a className="text-link" href="/faq">
              Read all frequently asked questions <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <ConsultationCta />
    </div>
  );
}
