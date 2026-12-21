import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/service-ui";
import { deadlineNote, services } from "@/lib/content";

export function generateStaticParams() {
  return services.map(service => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  return service ? { title: service.title, description: service.description } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return (
    <>
      <PageIntro eyebrow={service.category} title={service.title} body={service.description} />
      <section className="section">
        <div className="shell reading-grid">
          <article className="prose">
            <h2>What we can review together</h2>
            <ul>{service.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            {service.category === "Developer payment support" && <p className="notice">{deadlineNote}</p>}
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
