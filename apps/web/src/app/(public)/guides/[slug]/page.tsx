import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConsultationCta, PageIntro } from "@/components/service-ui";
import { guides } from "@/lib/content";

export function generateStaticParams() {
  return guides.map(guide => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find(item => item.slug === slug);
  return guide ? { title: guide.title, description: guide.intro } : {};
}

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find(item => item.slug === slug);
  if (!guide) notFound();
  return (
    <>
      <PageIntro eyebrow={guide.category} title={guide.title} body={guide.intro} />
      <section className="section"><article className="shell prose">
        <h2>Your checklist</h2><ul>{guide.points.map(point => <li key={point}>{point}</li>)}</ul>
      </article></section>
      <ConsultationCta />
    </>
  );
}
