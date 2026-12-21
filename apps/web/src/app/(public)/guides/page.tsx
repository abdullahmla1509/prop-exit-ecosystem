import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ConsultationCta, PageIntro } from "@/components/service-ui";
import { guides } from "@/lib/content";

export const metadata: Metadata = { title: "Dubai Property & Developer Payment Guides" };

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
