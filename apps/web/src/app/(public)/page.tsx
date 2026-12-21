import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarClock, LockKeyhole, MapPin } from "lucide-react";
import { ConsultationCta, ServiceGrid, Steps } from "@/components/service-ui";
import { ScrollOrnament } from "@/components/scroll-ornament";
import { guides } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero" data-scroll-section>
        <Image src="/dubai-skyline.webp" alt="" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--light"><span className="gold-rule" /> Dubai property consultations</span>
            <h1>Clarity for your next<br className="hero-break" /> property decision<span>.</span></h1>
            <p>Private sale, resale and purchase consultations. Practical support for developer payments, grace periods and settlement discussions.</p>
            <div className="button-row">
              <Link href="/consultation" className="button button--primary">Request a consultation <ArrowUpRight size={18} /></Link>
              <Link href="#services" className="button button--glass">Explore services <ArrowDown size={17} /></Link>
            </div>
          </div>
          <ScrollOrnament kind="orbit" />
        </div>
        <div className="hero-caption"><MapPin size={15} /> Dubai, United Arab Emirates</div>
      </section>
      <div className="shell trust-rail">
        <span><LockKeyhole size={18} /> Private consultations</span>
        <span><CalendarClock size={18} /> Deadline-aware payment support</span>
        <span><MapPin size={18} /> Dubai-focused</span>
      </div>
      <section className="section" id="services">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">Our services</span><h2>Support for your next move.</h2></div>
            <p>Choose the topic that fits your situation. Every case starts with a private consultation.</p>
          </div>
          <ServiceGrid />
        </div>
      </section>
      <Steps />
      <section className="section feature-section">
        <div className="shell feature-grid">
          <div className="feature-image">
            <Image src="/dubai-interior.webp" alt="Sunlit Dubai architecture with a view across the city" fill sizes="(max-width: 750px) 100vw, 50vw" />
          </div>
          <div className="feature-copy">
            <span className="eyebrow">Developer payment support</span>
            <h2>Has your developer sent a notice?</h2>
            <p>Record what it asks you to do and the deadline it states. Keep a copy of the notice and delivery record. If time is short, consider prompt advice from a licensed professional.</p>
            <Link href="/guides/developer-payment-notice-checklist" className="text-link">Read the notice checklist <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
      <section className="section guides-section">
        <div className="shell">
          <div className="section-heading">
            <div><span className="eyebrow">Guides</span><h2>Prepare for your next conversation.</h2></div>
            <Link className="text-link" href="/guides">All guides <ArrowUpRight size={17} /></Link>
          </div>
          <div className="guide-grid">
            {guides.slice(0, 3).map(guide => (
              <Link className="guide-card" href={"/guides/" + guide.slug} key={guide.slug}>
                <span>{guide.category}</span><h3>{guide.title}</h3><ArrowRight size={19} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
