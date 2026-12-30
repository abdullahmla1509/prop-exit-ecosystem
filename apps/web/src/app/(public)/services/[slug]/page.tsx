import {optionalRecords} from "@/lib/editorial";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/service-ui";
import { deadlineNote, services } from "@/lib/content";
import { breadcrumbJsonLd, publicMetadata } from "@/lib/public-seo";
import { ResalePage, resaleSeo } from "../resale";
import { FormFPage, formFSeo } from "../form-f-disputes";
import { HandoverPage, handoverSeo } from "../delayed-handover";
import { NonRegistrationPage, nonRegistrationSeo } from "../non-registration";
import { DevelopmentPage, developmentSeo } from "../development";
import { DistressPage, distressSeo } from "../distress";
import { PurchasePage, purchaseSeo } from "../purchase";
import { GracePage, graceSeo } from "../grace";
import { PaymentPlanPage, paymentPlanSeo } from "../payment-plan";
import { SettlementPage, settlementSeo } from "../settlement";

export const dynamic="force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  return service ? publicMetadata({
    path: "/services/" + service.slug,
    ...(service.id === "sale-resale" ? resaleSeo
      : service.id === "form-f-disputes" ? formFSeo
      : service.id === "delayed-handover" ? handoverSeo
      : service.id === "non-registration" ? nonRegistrationSeo
      : service.id === "development" ? developmentSeo
      : service.id === "distress-deals" ? distressSeo
      : service.id === "purchase" ? purchaseSeo
      : service.id === "grace-period" ? graceSeo
      : service.id === "payment-plan" ? paymentPlanSeo
      : service.id === "settlement" ? settlementSeo
      : { title: service.title, description: service.description }),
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
  const schema = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, serviceSchema]) }} />;
  if (service.id === "form-f-disputes") {
    return <>{schema}<FormFPage service={service} /></>;
  }
  if (service.id === "delayed-handover") {
    return <>{schema}<HandoverPage service={service} /></>;
  }
  if (service.id === "non-registration") {
    return <>{schema}<NonRegistrationPage service={service} /></>;
  }
  if (service.id === "development") {
    return <>{schema}<DevelopmentPage service={service} /></>;
  }
  if (service.id === "distress-deals") {
    return <>{schema}<DistressPage service={service} /></>;
  }
  const resources = await optionalRecords(service.id);
  if (service.id === "sale-resale") {
    return <>{schema}<ResalePage service={service} resources={resources} /></>;
  }
  if (service.id === "purchase") {
    return <>{schema}<PurchasePage service={service} resources={resources} /></>;
  }
  if (service.id === "grace-period") {
    return <>{schema}<GracePage service={service} resources={resources} /></>;
  }
  if (service.id === "payment-plan") {
    return <>{schema}<PaymentPlanPage service={service} resources={resources} /></>;
  }
  if (service.id === "settlement") {
    return <>{schema}<SettlementPage service={service} resources={resources} /></>;
  }
  return (
    <>
      {schema}
      <PageIntro eyebrow={service.category} title={service.title} body={service.description} />
      <section className="section">
        <div className="shell reading-grid">
          <article className="prose">
            <h2>What we can review together</h2>
            <ul>{service.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            {service.category === "Developer payment support" && <p className="notice">{deadlineNote}</p>}
            {resources.map(r=><p key={r.id}><a href={r.path}>{r.copy.title}</a></p>)}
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
