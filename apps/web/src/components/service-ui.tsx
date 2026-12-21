import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Clock3, FileText, Handshake, Landmark, Layers3, type LucideIcon,
} from "lucide-react";
import type { ServiceId } from "@propexit/contracts";
import { services, steps } from "@/lib/content";
import { ScrollOrnament } from "./scroll-ornament";

const icons: Record<ServiceId, LucideIcon> = {
  "sale-resale": Landmark, purchase: FileText, "grace-period": Clock3,
  "payment-plan": Layers3, settlement: Handshake, unsure: FileText,
};

export function ServiceGrid({ items = services }: { items?: typeof services }) {
  return (
    <div className="service-grid">
      {items.map(service => {
        const Icon = icons[service.id];
        return (
          <Link href={"/services/" + service.slug} className={"service-card service-card--" + service.id} key={service.id}>
            <span className="service-icon"><Icon size={23} strokeWidth={1.6} /></span>
            <span className="card-arrow"><ArrowUpRight size={20} /></span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="card-link">Explore service <ArrowRight size={15} /></span>
          </Link>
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
          <ScrollOrnament kind="tower" />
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
