import { records } from "@/lib/editorial";
import type { Metadata } from "next";

import { ArrowUpRight } from "lucide-react";
import { ConsultationCta, PageIntro } from "@/components/service-ui";
import { guides } from "@/lib/content";
import { publicMetadata } from "@/lib/public-seo";

export const metadata: Metadata = publicMetadata({
  path: "/guides",
  title: "Dubai Property & Payment Guides",
  description:
    "Practical PropExit checklists for property decisions, developer notices and payment plans.",
});

export default async function Guides() {
  const current = [
    ...guides,
    ...(await records())
      .filter((r) => r.id === "grace")
      .map(({ copy }) => ({
        ...copy,
        category: "Developer payments",
        intro: copy.excerpt,
      })),
  ];
  return (
    <>
      <PageIntro
        eyebrow="Guides"
        title="Prepare for your next property decision."
        body="Practical checklists for reviewing proposed terms, developer instalments and payment deadlines."
      />
      <section className="section">
        <div className="shell guide-grid">
          {current.map((guide) => (
            <a
              className="guide-card"
              href={"/guides/" + guide.slug}
              key={guide.slug}
            >
              <span>{guide.category}</span>
              <h3>{guide.title}</h3>
              <p>{guide.intro}</p>
              <ArrowUpRight size={19} />
            </a>
          ))}
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
