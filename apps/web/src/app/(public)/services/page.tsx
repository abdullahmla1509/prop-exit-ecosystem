import type { Metadata } from "next";
import { ConsultationCta, PageIntro, ServiceGrid } from "@/components/service-ui";
import { services } from "@/lib/content";
import { publicMetadata } from "@/lib/public-seo";

export const metadata: Metadata = publicMetadata({
  path: "/services",
  title: "Property & Developer Payment Services",
  description: "Explore PropExit sale, purchase and developer payment consultation services.",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Our services" title="Practical help for your next property decision."
        body="Explore a private consultation about a sale, resale or purchase, or get support with a developer payment concern." />
      {(["Property consultations", "Developer payment support"] as const).map(category => (
        <section className="section" key={category}>
          <div className="shell">
            <div className="section-heading"><h2>{category}</h2></div>
            <ServiceGrid items={services.filter(service => service.category === category)} />
          </div>
        </section>
      ))}
      <ConsultationCta />
    </>
  );
}
