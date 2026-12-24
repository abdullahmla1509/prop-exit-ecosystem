import { pageSize } from "@propexit/contracts";
import { snapshot } from "@/lib/editorial";
import type { Metadata } from "next";

import { ArrowUpRight } from "lucide-react";
import { ConsultationCta, PageIntro } from "@/components/service-ui";
import { guides } from "@/lib/content";
import { publicMetadata } from "@/lib/public-seo";

type Props = { searchParams: Promise<{ page?: string }> };
const url = (p: number) => (p === 1 ? "/guides" : "/guides?page=" + p);
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const page = Number((await searchParams).page || 1);
  return publicMetadata({
    path: url(page),
    title:
      "Dubai Property & Payment Guides" + (page > 1 ? " - Page " + page : ""),
    description:
      "Practical PropExit checklists for property decisions, developer notices and payment plans.",
  });
}

export default async function Guides({ searchParams }: Props) {
  const page = Number((await searchParams).page || 1);
  const { items, total } = await snapshot();
  const current = [
    ...(page === 1 ? guides : []),
    ...items.map(({ copy }) => ({
      ...copy,
      category: "Guide",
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
          {page > 1 && <a href={url(page - 1)}>Previous guides</a>}
          {total > page * pageSize && <a href={url(page + 1)}>Next guides</a>}
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
