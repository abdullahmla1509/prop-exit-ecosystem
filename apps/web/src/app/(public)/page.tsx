import {optionalRecords} from "@/lib/editorial";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarClock, Check,
  ClipboardCheck, FileText, Landmark, Layers3, Handshake, Clock3, MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ServiceId } from "@propexit/contracts";
import { services, steps, guides } from "@/lib/content";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { IntakeForm } from "@/components/intake-form";
import { randomUUID } from "node:crypto";
import { publicMetadata } from "@/lib/public-seo";

export const metadata = publicMetadata({
  path: "/",
  title: "Dubai Property Consultations | PropExit",
  description: "Private sale, resale, purchase and developer payment consultations in Dubai.",
});

const serviceIcons: Record<ServiceId, LucideIcon> = {
  "sale-resale": Landmark,
  purchase: FileText,
  "grace-period": Clock3,
  "payment-plan": Layers3,
  settlement: Handshake,
  unsure: FileText,
};

const faqs = [
  ["When should I enquire?", "Enquire as soon as a decision, payment or developer notice needs a clear next step. A consultation does not change a deadline, so allow time for prompt review."],
  ["Do I need a specific property?", "No. You can enquire while exploring a purchase or discuss an existing sale, resale or developer payment position."],
  ["Does an enquiry affect my deadline?", "No. An enquiry or request to the developer does not pause an existing obligation unless a formal change is agreed and takes effect."],
  ["Can I discuss resale and payment concerns together?", "Yes. Tell us both issues and identify any deadlines so we can discuss the relevant questions and practical next steps."],
];

export default async function Home({ searchParams }: { searchParams: Promise<{ reference?: string | string[]; formError?: string | string[] }> }) {
  const featured=(await optionalRecords()).filter(r=>r.copy.featured);
  const { reference, formError } = await searchParams;
  const submittedReference = typeof reference === "string" && /^PX-[A-Z0-9]{20}$/.test(reference) ? reference : undefined;
  const lowScriptError = typeof formError === "string" ? formError : undefined;
  return (
    <>
      <section className="hero" data-scroll-section>
        <Image src="/dubai-skyline.webp" alt="" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--light"><span className="gold-rule" /> Dubai property consultations</span>
            <h1>Clarity for your next<br className="hero-break" /> property decision<span>.</span></h1>
            <p>Private sale, resale and purchase consultations, plus practical support for developer payments, grace periods and settlement discussions.</p>
            <div className="button-row">
              <Link href="/consultation" className="button button--primary">Request a consultation <ArrowUpRight size={18} /></Link>
              <Link href="#services" className="button button--glass">Explore services <ArrowDown size={17} /></Link>
            </div>
          </div>
          <ScrollOrnament kind="orbit" />
        </div>
        <div className="hero-caption"><MapPin size={15} /> Dubai, United Arab Emirates</div>
      </section>

      <section className="section" id="services">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">How we can help</span><h2>Support for your next move.</h2></div>
            <p>Choose the decision or developer payment issue that fits your position.</p>
          </div>
          {(["Property consultations", "Developer payment support"] as const).map(category => (
            <div className="home-service-group" key={category}>
              <h3>{category}</h3>
              <div className="home-service-grid">
                {services.filter(service => service.category === category).map(service => {
                  const Icon = serviceIcons[service.id];
                  return (
                    <Link className="home-service-card" href={"/services/" + service.slug} key={service.id}>
                      <span className="service-icon"><Icon size={23} strokeWidth={1.6} /></span>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <span className="card-link">Explore service <ArrowRight size={15} /></span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section process-section" data-scroll-section>
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">How it works</span><h2>A clear next step.</h2></div>
            <p>Scope and fees are discussed before any further work begins.</p>
          </div>
          <ScrollOrnament kind="progress" />
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div className="step" key={step.title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">What you’ll take away</span><h2>A more practical view of your options.</h2></div>
            <p>Outputs depend on the consultation and the scope we agree.</p>
          </div>
          <div className="takeaway-grid">
            <article className="takeaway-card"><span className="takeaway-icon"><ClipboardCheck size={21} /></span><h3>Sale or resale checklist</h3><p>What to verify about ownership, contract terms, outstanding instalments and transfer milestones.</p></article>
            <article className="takeaway-card"><span className="takeaway-icon"><CalendarClock size={21} /></span><h3>Purchase commitment overview</h3><p>A clearer view of upfront costs, future instalments and the commitments that follow a reservation or signing.</p></article>
            <article className="takeaway-card"><span className="takeaway-icon"><Layers3 size={21} /></span><h3>A usable payment proposal</h3><p>A structured view of proposed dates and amounts to discuss with the developer, with original terms kept visible.</p></article>
          </div>
        </div>
      </section>

      <section className="section notice-section">
        <div className="shell feature-grid">
          <div className="feature-image">
            <Image src="/dubai-interior.webp" alt="Sunlit limestone interior in Dubai" fill sizes="(max-width: 750px) 100vw, 50vw" />
          </div>
          <div className="feature-copy">
            <span className="eyebrow">Received a developer notice?</span>
            <h2>Record the detail while it is current.</h2>
            <p>Keep the stated date, requested action and delivery record. Compare the notice with the latest statement and note any difference.</p>
            <p className="notice">Enquiring does not pause an existing deadline.</p>
            <Link href="/guides/developer-payment-notice-checklist" className="text-link">Read the notice checklist <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section ready-section">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">What to have ready</span><h2>Prepare the documents that fit your question.</h2></div>
            <p>Bring summaries and key dates; keep private files out of the homepage form.</p>
          </div>
          <div className="ready-grid">
            <article className="ready-card"><span className="ready-label">Transaction advice</span><h3>For sale, resale or purchase</h3><ul>{["Proposed terms or ownership and contract details","Current payment schedule","Known signing, transfer or instalment dates"].map(text => <li key={text}><Check size={16} />{text}</li>)}</ul></article>
            <article className="ready-card"><span className="ready-label">Developer payment support</span><h3>For a payment or notice question</h3><ul>{["Latest statement and amount paid","Upcoming or overdue instalment dates","Relevant notices or proposed terms"].map(text => <li key={text}><Check size={16} />{text}</li>)}</ul></article>
          </div>
        </div>
      </section>

      <section className="section guides-section">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">Practical guides</span><h2>Prepare for your next conversation.</h2></div>
            <a className="text-link" href="/articles">View articles</a>
            <Link className="text-link" href="/guides">View all guides <ArrowUpRight size={17} /></Link>
          </div>
          <div className="guide-grid">
            {featured.map(({path,copy,id})=><a className="guide-card" href={path} key={id}><span>{path.startsWith("/guides/")?"Guide":"Article"}</span><h3>{copy.title}</h3><p>{copy.excerpt}</p><ArrowRight size={19}/></a>)}
            {guides.slice(0, featured.length ? 2 : 3).map(guide => (
              <Link className="guide-card" href={"/guides/" + guide.slug} key={guide.slug}>
                <span>{guide.category}</span><h3>{guide.title}</h3><p>{guide.intro}</p><ArrowRight size={19} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="shell faq-layout">
          <div className="section-heading"><div><span className="eyebrow">Common questions</span><h2>Before you enquire.</h2></div></div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
            <Link className="text-link" href="/faq">Visit the full FAQ <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact" data-scroll-section>
        <div className="shell">
          <div className="contact-panel">
            <div className="contact-copy">
              <span className="eyebrow eyebrow--light">Contact PropExit</span>
              <h2>Describe the property or payment issue.</h2>
              <p>Share the relevant dates and what decision or response you need next.</p>
              <ScrollOrnament kind="prism" />
            </div>
            <div className="contact-form">
              <IntakeForm
                initialService="unsure"
                initialRequestId={randomUUID()}
                submittedReference={submittedReference}
                formError={lowScriptError}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
