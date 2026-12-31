import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, CalendarClock, FileText, Landmark } from "lucide-react";
import { ScrollOrnament } from "@/components/scroll-ornament";
import {
  absoluteUrl,
  organizationJsonLd,
  publicMetadata,
} from "@/lib/public-seo";
import styles from "./about.module.css";

const title = "About Our UAE Property Consultations";
const description =
  "Meet PropExit and see how we help buyers and owners across the UAE review off-plan purchases, prepare for a resale and discuss payments with developers.";

export const metadata: Metadata = publicMetadata({
  path: "/about",
  title,
  description,
});

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: absoluteUrl("/about"),
  name: title,
  description,
  mainEntity: { "@id": organizationJsonLd()["@id"] },
};

const steps = [
  [
    "Start with your decision",
    "Tell us what you’re considering and which date matters most. We’ll ask what you already know and what you need to decide.",
  ],
  [
    "Check the records together",
    "We compare the terms you’ve been offered with the records you have. A missing payment credit or a verbal promise becomes a specific question to raise.",
  ],
  [
    "Agree the next step",
    "You decide how to proceed. Before anyone contacts a developer on your behalf, you approve the specific proposal and confirm who may share it.",
  ],
];

function Request() {
  return (
    <a className="button button--primary" href="/consultation">
      Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="page-intro">
        <div className="shell page-intro-inner">
          <ScrollOrnament kind="orbit" />
          <span className="eyebrow eyebrow--light">
            <span className="gold-rule" /> About PropExit
          </span>
          <h1>Your property. Your next move.</h1>
          <p>
            PropExit provides private property consultations across the United Arab Emirates. We help
            buyers and owners understand their contracts, see which payments are
            coming up and weigh their options before they commit.
          </p>
          <div className={styles.actions}>
            <Request />
            <a className="button button--glass" href="/services">
              Explore services <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell feature-grid">
          <div className="feature-image">
            <Image
              src="/dubai-interior.webp"
              alt="Sunlit limestone interior in Dubai"
              fill
              sizes="(max-width: 750px) 100vw, 56vw"
            />
          </div>
          <div className="feature-copy">
            <span className="eyebrow">Why PropExit exists</span>
            <h2>One decision can change the next.</h2>
            <p>
              A smaller booking payment can leave more to pay at handover. A
              resale you’re counting on might happen after your next instalment
              falls due.
            </p>
            <p>
              We help you connect the terms on paper with the dates and amounts
              you can manage. If a payment looks difficult, we can help you
              prepare a specific request to put to your developer.
            </p>
          </div>
        </div>
      </section>
      <section className={`shell section ${styles.people}`} id="who-we-help">
        <div className="section-heading">
          <h2>Who we help</h2>
        </div>
        <div className="takeaway-grid">
          <article className="takeaway-card">
            <span className="takeaway-icon">
              <FileText size={21} aria-hidden="true" />
            </span>
            <h3>Buyers considering an offer</h3>
            <p>
              Before reserving an off-plan unit, compare what’s due at signing
              with later instalments and identify terms to get in writing.
            </p>
            <p>
              <a href="/services/off-plan-consultations">
                Off-Plan Consultations
              </a>
            </p>
          </article>
          <article className="takeaway-card">
            <span className="takeaway-icon">
              <Landmark size={21} aria-hidden="true" />
            </span>
            <h3>Owners weighing a sale</h3>
            <p>
              Check how the proposed transfer date fits your outstanding
              commitments and which conditions to confirm with the developer.
            </p>
            <p>
              <a href="/services/sale-resale-consultation">
                Sale and resale consultations
              </a>
            </p>
          </article>
          <article className="takeaway-card">
            <span className="takeaway-icon">
              <CalendarClock size={21} aria-hidden="true" />
            </span>
            <h3>Purchasers facing payment difficulties</h3>
            <p>
              Decide whether to{" "}
              <a href="/services/developer-grace-period">request more time</a>{" "}
              for one payment,{" "}
              <a href="/services/payment-plan-restructuring">
                revise several instalments
              </a>{" "}
              or{" "}
              <a href="/services/settlement-negotiation">
                discuss a settlement
              </a>{" "}
              over disputed terms.
            </p>
          </article>
        </div>
      </section>
      <section className="section process-section" id="approach">
        <div className="shell">
          <div className="section-heading">
            <h2>How we work</h2>
            <a className="text-link" href="/how-it-works">
              How consultations work{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ol className={`steps-grid ${styles.steps}`} role="list">
            {steps.map(([heading, body], index) => (
              <li className="step" key={heading}>
                <span aria-hidden="true" className="step-number">
                  0{index + 1}
                </span>
                <h3>{heading}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section shell" id="expectations">
        <div className="section-heading">
          <h2>What you can expect</h2>
        </div>
        <div className={`ready-grid ${styles.expectations}`}>
          <div className="ready-card">
            <h3>A practical review</h3>
            <p>
              If an instalment looks difficult, we can match receipts to your
              statement and help draft a proposal showing what you could pay and
              when. Any change depends on the parties’ agreement, the contract
              and the applicable procedure.
            </p>
            <p>
              Before further work, we explain who would provide it, what it
              covers, the fees and any authority needed.
            </p>
          </div>
          <div className="ready-card">
            <h3>A private first conversation</h3>
            <p>
              Use the consultation form to share your contact details, a brief
              description of your situation and any important dates. Keep your
              records ready for the discussion.
            </p>
            <p>
              Leave private documents, identity numbers and bank details out of
              the form. Read the <a href="/privacy">pilot privacy notice</a> for
              how enquiries are handled.
            </p>
          </div>
        </div>
        <aside className={styles.example} aria-labelledby="official-check">
          <h3 id="official-check">
            What can an official project check tell you?
          </h3>
          <p>
            Dubai Land Department’s{" "}
            <a href="https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/">
              Project Status Enquiry
            </a>{" "}
            shows project details and reported completion. To understand when
            your own instalment falls due, check the milestone in your contract
            against the developer’s payment schedule.
          </p>
          <p>
            For evidence specific to your unit, ask the developer about the
            provisional registration certificate at the appropriate stage. DLD’s{" "}
            <a href="https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale">
              initial sale registration service
            </a>{" "}
            explains how developers register off-plan sales.
          </p>
        </aside>
      </section>
      <section className="section cta-section">
        <div className="shell">
          <div className="cta-panel">
            <ScrollOrnament kind="prism" />
            <div className="cta-content">
              <span className="eyebrow eyebrow--light">Your next step</span>
              <h2>What are you deciding?</h2>
              <p>
                Tell us the question you’d like to talk through, or start with a
                guide to the records worth gathering.
              </p>
              <div className={styles.actions}>
                <Request />
                <a href="/guides" className="button button--glass">
                  Browse guides <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
