import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Clock3, FileText, Handshake, Landmark, Layers3, Building2, CalendarClock, FileQuestion, Scale, Timer, type LucideIcon,
} from "lucide-react";
import type { CatalogueItem } from "@/lib/service-catalogue";
import { steps } from "@/lib/content";
import { ScrollOrnament } from "./scroll-ornament";

const icons: Record<CatalogueItem["id"], LucideIcon> = {
  "sale-resale": Landmark, purchase: FileText, "grace-period": Clock3,
  "payment-plan": Layers3, settlement: Handshake,
  "distress-deals": Timer, development: Building2, "non-registration": FileQuestion,
  "delayed-handover": CalendarClock, "form-f-disputes": Scale,
};

export function ServiceGrid({ items }: { items: CatalogueItem[] }) {
  return (
    <div className="service-grid">
      {items.map(service => {
        const Icon = icons[service.id];
        return (
          <a id={service.id} href={service.kind === "detail" ? service.href : "/consultation"} className={"service-card service-card--" + service.id} key={service.id}>
            <span className="service-icon"><Icon size={23} strokeWidth={1.6} /></span>
            <span className="card-arrow"><ArrowUpRight size={20} /></span>
            <h3>{service.label}</h3>
            <p>{service.summary}</p>
            <span className="card-link">{service.kind === "detail" ? "Explore service" : "Request a consultation"} <ArrowRight size={15} /></span>
          </a>
        );
      })}
    </div>
  );
}

export function Steps() {
  return (
    <section className="section process-section" data-scroll-section>
      <div className="shell">
        <div className="section-heading">
          <div><span className="eyebrow">How it works</span><h2>A clear next step.</h2></div>
          <Link className="text-link" href="/how-it-works">See the full process <ArrowUpRight size={17} /></Link>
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
  );
}

export function ConsultationCta() {
  return (
    <section className="section cta-section">
      <div className="shell">
        <div className="cta-panel" data-scroll-section>
          <ScrollOrnament kind="prism" />
          <div className="cta-content">
            <span className="eyebrow eyebrow--light">Private consultations</span>
            <h2>Talk through your options.</h2>
            <p>Tell us what you’re considering and any dates that matter. We’ll help you identify the next practical step.</p>
            <Link className="button button--primary" href="/consultation">Request a consultation <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <section className="page-intro" data-scroll-section>
      <div className="shell page-intro-inner">
        <ScrollOrnament kind="orbit" />
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{title}</h1><p>{body}</p>
      </div>
    </section>
  );
}
