import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

import { ConsultationCta, PageIntro } from "@/components/service-ui";
import { guides } from "@/lib/content";
import { breadcrumbJsonLd, publicMetadata } from "@/lib/public-seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  return guide
    ? publicMetadata({
        path: "/guides/" + guide.slug,
        title: guide.title,
        description: guide.intro,
      })
    : {};
}

export default async function Guide({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.title, path: "/guides/" + guide.slug },
  ]);
  const matchingService =
    guide.slug === "sale-resale-consultation-checklist"
      ? "sale-resale-consultation"
      : guide.slug === "property-purchase-consultation-checklist"
        ? "off-plan-consultations"
        : guide.slug === "revise-developer-payment-plan"
          ? "payment-plan-restructuring"
          : null;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageIntro
        eyebrow={guide.category}
        title={guide.title}
        body={guide.intro}
      />
      <section className="section">
        <article className="shell prose">
          <h2>Your checklist</h2>
          <ul>
            {guide.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {matchingService && (
            <p>
              <Link href={"/services/" + matchingService}>
                Discuss this checklist through the matching consultation
              </Link>
              .
            </p>
          )}
        </article>
      </section>
      <ConsultationCta />
    </>
  );
}
