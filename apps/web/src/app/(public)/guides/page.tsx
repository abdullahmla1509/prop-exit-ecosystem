import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ConsultationCta, PageIntro } from "@/components/service-ui";
import { guides } from "@/lib/content";
import { publicMetadata } from "@/lib/public-seo";

export const metadata: Metadata = publicMetadata({
  path: "/guides",
  title: "Dubai Property & Payment Guides",
  description: "Practical PropExit checklists for property decisions, developer notices and payment plans.",
});

export default function Guides() {
  return (
    <>
      <PageIntro eyebrow="Guides" title="Prepare for your next property decision."
        body="Practical checklists for reviewing proposed terms, developer instalments and payment deadlines." />
      <section className="section"><div className="shell guide-grid">
        {guides.map(guide => <Link className="guide-card" href={"/guides/" + guide.slug} key={guide.slug}>
          <span>{guide.category}</span><h3>{guide.title}</h3><p>{guide.intro}</p><ArrowUpRight size={19} />
        </Link>)}
      </div></section>
      <ConsultationCta />
    </>
  );
}
