import {optionalRecords} from "@/lib/editorial";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/service-ui";
import { deadlineNote, services } from "@/lib/content";
import { breadcrumbJsonLd, publicMetadata } from "@/lib/public-seo";

export function generateStaticParams() {
  return services.filter(s=>s.id!=="grace-period").map(service => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  return service ? publicMetadata({
    path: "/services/" + service.slug,
    title: service.title,
    description: service.description,
  }) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: "/services/" + service.slug },
  ]);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://propexit.ae/services/" + service.slug + "#service",
    name: service.title,
    description: service.description,
    provider: { "@id": "https://propexit.ae/#organization" },
  };
  const resources = service.id==="grace-period" ? (await optionalRecords()).filter(r=>r.copy.service) : [];
  const matchingGuide = service.id === "sale-resale" ? "sale-resale-consultation-checklist"
    : service.id === "purchase" ? "property-purchase-consultation-checklist"
    : service.id === "payment-plan" ? "revise-developer-payment-plan"
    : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, serviceSchema]) }} />
      <PageIntro eyebrow={service.category} title={service.title} body={service.description} />
      <section className="section">
        <div className="shell reading-grid">
          <article className="prose">
            <h2>What we can review together</h2>
            <ul>{service.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            {service.category === "Developer payment support" && <p className="notice">{deadlineNote}</p>}
            {resources.map(r=><p key={r.id}><a href={r.path}>{r.copy.title}</a></p>)}
            {matchingGuide && <p><Link href={"/guides/" + matchingGuide}>Read the matching preparation guide</Link>.</p>}
          </article>
          <aside className="side-panel"><h2>Start with a consultation</h2>
            <p>Tell us about your situation and any important dates. We’ll review your request and explain the next step.</p>
            <Link className="button button--primary" href={"/consultation?service=" + service.id}>Request a consultation <ArrowUpRight size={17} /></Link>
          </aside>
        </div>
      </section>
    </>
  );
}
