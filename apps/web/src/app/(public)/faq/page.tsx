import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Handshake,
  Landmark,
  MessagesSquare,
} from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { absoluteUrl, publicMetadata } from "@/lib/public-seo";
import styles from "../services/hub.module.css";
import faq from "./faq.module.css";

export const metadata: Metadata = publicMetadata({
  path: "/faq",
  title: "Dubai Property Consultation FAQs",
  description:
    "Find answers about buying or reselling in Dubai, developer payments, notice deadlines, sharing records and preparing for a PropExit consultation.",
});

const groups = [
  {
    id: "consultations",
    label: "Getting started",
    title: "Starting a consultation",
    icon: MessagesSquare,
    questions: [
      {
        q: "Which service should I choose?",
        a: "Start with the decision closest to you. Choose purchase for an offer you’re considering, sale or resale for a possible transfer, or payment support for an instalment or dispute. If you’re unsure, describe the decision in the form.",
        links: [["Compare services", "/services"]],
      },
      {
        q: "Can I enquire with incomplete records?",
        a: "Yes. Start with what you know, including the nearest deadline. Have any offer, agreement, schedule, statement or notice ready for the discussion. We can help identify what’s missing.",
        links: [["What to prepare", "/how-it-works#prepare"]],
      },
      {
        q: "Can I ask about both a resale and a developer payment?",
        a: "Yes. Include both issues in the brief summary. Give the proposed transfer date and any payment or notice deadline so we can discuss which needs attention first.",
      },
      {
        q: "What does my PropExit reference mean?",
        a: "It confirms receipt of your consultation request. Keep it for follow-up with PropExit. A Dubai Land Department application has its own details and a separate status check.",
        links: [
          ["How consultations work", "/how-it-works"],
          ["Check a DLD application", "#official-checks"],
        ],
      },
      {
        q: "How will I know what further work costs?",
        a: "Before additional work, we explain who would provide it, what it covers, the fees and any authority needed. Ask about the scope and cost before deciding whether to proceed.",
      },
    ],
  },
  {
    id: "purchase-and-resale",
    label: "Buying and selling",
    title: "Purchase, sale and resale",
    icon: Landmark,
    questions: [
      {
        q: "Can I request a purchase consultation before choosing a property?",
        a: "Yes. Tell us what you’re comparing and when you need to decide. If you have two offers, bring both payment schedules so we can compare the upfront and later amounts.",
        links: [["Off-Plan Consultations", "/services/off-plan-consultations"]],
      },
      {
        q: "What should I check before signing an offer or SPA?",
        a: "Compare the unit details, booking terms, cancellation wording and payment milestones in the offer and draft sale and purchase agreement (SPA). Ask for any missing promise or conflicting term to be clarified in writing.",
        links: [
          [
            "Purchase preparation checklist",
            "/guides/property-purchase-consultation-checklist",
          ],
        ],
      },
      {
        q: "Can I resell an off-plan unit before handover?",
        a: "It depends on your agreement, the unit’s registration and the applicable transfer conditions. Check the SPA, outstanding payments and registration evidence. Ask the developer which approvals or conditions apply to your unit before promising a transfer date.",
        links: [
          [
            "Sale and resale consultations",
            "/services/sale-resale-consultation",
          ],
          ["Resale checklist", "/guides/sale-resale-consultation-checklist"],
        ],
      },
      {
        q: "Does project progress confirm ownership or resale eligibility?",
        a: "No. A project lookup shows development-level information. A title deed check verifies the validity of a DLD-issued deed. Review your unit records and transfer terms separately.",
        links: [["Compare official Dubai checks", "#official-checks"]],
      },
    ],
  },
  {
    id: "payments-and-notices",
    label: "Payments and notices",
    title: "Developer payments and notices",
    icon: FileText,
    questions: [
      {
        q: "Can PropExit arrange a grace period?",
        a: "We can help prepare a request for more time on one instalment and support authorised follow-up. The developer decides whether to agree and on what terms. Start with the amount due and a realistic payment date.",
        links: [
          ["Developer grace periods", "/services/developer-grace-period"],
        ],
      },
      {
        q: "What if several instalments are difficult to meet?",
        a: "Compare the current schedule with dates and amounts you could manage. Include arrears and show how any deferred amount affects later payments. A revised plan may suit you better than moving one deadline.",
        links: [
          [
            "Payment plan restructuring",
            "/services/payment-plan-restructuring",
          ],
          [
            "Prepare a revised schedule",
            "/guides/revise-developer-payment-plan",
          ],
        ],
      },
      {
        q: "When should I discuss a settlement?",
        a: "Consider a settlement discussion if you dispute the balance, question a charge or need to compare a conditional offer. Separate the amounts both sides recognise from the items still in dispute.",
        links: [
          ["Settlement negotiations", "/services/settlement-negotiation"],
        ],
      },
      {
        q: "What should I record when a notice arrives?",
        a: "Keep the full notice and delivery evidence. Record the sender, issue date, delivery method, date received, action requested and stated deadline. For a formal notice, choose the relevant payment topic and select “Yes” to enter the deadline shown.",
        links: [
          [
            "Developer payment notice checklist",
            "/guides/developer-payment-notice-checklist",
          ],
        ],
      },
      {
        q: "Will submitting a request change my due date?",
        a: "No. An enquiry, a pending request or an acknowledgement does not pause a payment or notice deadline. Keep the current obligations in view until an agreed change takes effect. Confirm the affected instalments, conditions and effective date in writing.",
      },
      {
        q: "Is a developer reminder the same as a formal Dubai notice?",
        a: "A reminder alone doesn’t establish that the formal Dubai off-plan procedure applies. Article 11 describes a process involving notice from Dubai Land Department (DLD), separate from private negotiations. Seek qualified advice promptly if the status of a notice is unclear.",
        links: [
          [
            "Dubai Law No. 19 of 2020 amending Article 11 (PDF)",
            "https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%2819%29%20of%202020%20Amending%20Law%20No.%20%2813%29%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.pdf#page=2",
          ],
        ],
      },
    ],
  },
  {
    id: "approval-and-privacy",
    label: "Approval and privacy",
    title: "Negotiation, approval and privacy",
    icon: Handshake,
    questions: [
      {
        q: "Who approves a proposal before it goes to the developer?",
        a: "You do. You review the specific wording, amounts and dates and confirm who may communicate the proposal on your behalf. Sending a consultation enquiry does not authorise that contact.",
      },
      {
        q: "How do I review a counteroffer?",
        a: "Compare it with the version you approved. Mark changes to payment dates, amounts, charges and conditions. Ask what still needs approval or a signature and when the terms would take effect.",
        links: [
          [
            "Compare settlement stages",
            "/services/settlement-negotiation#stages",
          ],
        ],
      },
      {
        q: "What should I share through the enquiry form?",
        a: "Choose a topic and provide your name and email. Add a short summary and relevant dates if available. Keep identity numbers, bank details and documents out of the form. If copies are needed, we’ll explain how to share them securely.",
        links: [["Read the pilot privacy notice", "/privacy"]],
      },
    ],
  },
];

const checks = [
  [
    "A Dubai development",
    "Project Status Enquiry",
    "https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/",
    "Project details and the reported completion percentage. Check your own contract for payment milestones.",
  ],
  [
    "A DLD-issued title deed",
    "Verify Title Deed",
    "https://dubailand.gov.ae/en/eservices/verify-title-deed-overview/",
    "Whether the title deed issued by Dubai Land Department is valid.",
  ],
  [
    "An application already submitted to DLD",
    "Application Status Enquiry",
    "https://dubailand.gov.ae/en/eservices/procedure-status-enquiry-overview/",
    "The status of an eligible real estate registration or disposition application submitted to DLD.",
  ],
];

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: absoluteUrl("/faq"),
  mainEntity: groups.flatMap((group) =>
    group.questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  ),
};

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export default function FaqPage() {
  return (
    <div className={styles.hub}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light">
            <span className="gold-rule" /> Dubai property consultations
          </span>
          <h1>Frequently asked questions</h1>
          <p>
            Choose a topic to find out what to prepare, which dates matter and
            where to check a Dubai property record.
          </p>
          <div className="button-row">
            <Request />
            <a className="button button--glass" href="#official-checks">
              Official Dubai checks <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <nav className={`shell ${faq.topics}`} aria-label="FAQ topics">
        {groups.map(({ id, label, icon: Icon }) => (
          <a className="takeaway-card" href={"#" + id} key={id}>
            <Icon size={20} aria-hidden="true" />
            {label}
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>
      {groups.map(({ id, title, questions, icon: Icon }, i) => (
        <section
          key={id}
          id={id}
          tabIndex={-1}
          className={`section ${faq.group} ${i % 2 ? "process-section" : ""}`}
        >
          <div className="shell faq-layout">
            <div>
              <span className="takeaway-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h2>{title}</h2>
            </div>
            <div className="faq-list">
              {questions.map(({ q, a, links }) => (
                <details className="faq-item" key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                  {links && (
                    <div className={faq.links}>
                      {links.map(([label, href]) => (
                        <a key={href} href={href}>
                          {label}
                        </a>
                      ))}
                    </div>
                  )}
                </details>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="shell section" id="official-checks" tabIndex={-1}>
        <span className="eyebrow">Quick reference</span>
        <h2 id="checks-title">Official Dubai property checks</h2>
        <p className={styles.lead}>
          Use the Dubai Land Department (DLD) tool that matches your record.
          Keep your PropExit consultation reference for follow-up with us. It
          can’t track a DLD application.
        </p>
        <p className={styles.hint}>
          Scroll across to see what each check confirms.
        </p>
        <div
          className={styles.scroll}
          role="region"
          aria-labelledby="checks-title"
          tabIndex={0}
        >
          <table aria-labelledby="checks-title">
            <thead>
              <tr>
                <th scope="col">What you want to check</th>
                <th scope="col">Official tool</th>
                <th scope="col">What that check confirms</th>
              </tr>
            </thead>
            <tbody>
              {checks.map(([subject, label, href, scope]) => (
                <tr key={href}>
                  <th scope="row">{subject}</th>
                  <td>
                    <a href={href}>{label}</a>
                  </td>
                  <td>{scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
              <h2>Still have a question?</h2>
              <p>
                Tell us what you’re deciding and flag any payment, signing or
                notice deadline.
              </p>
              <div className="button-row">
                <Request />
                <a className="button button--glass" href="/guides">
                  Browse guides <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
