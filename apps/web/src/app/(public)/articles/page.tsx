import { pageSize } from "@propexit/contracts";
import { records } from "@/lib/editorial";
import { publicMetadata } from "@/lib/public-seo";
import { PageIntro } from "@/components/service-ui";
type Props = { searchParams: Promise<{ page?: string }> };
const url = (n: number) => (n === 1 ? "/articles" : "/articles?page=" + n);
export async function generateMetadata({ searchParams }: Props) {
  const page = Number((await searchParams).page || 1);
  return publicMetadata({
    path: url(page),
    title:
      "Dubai property and developer payment articles" +
      (page > 1 ? " – Page " + page : ""),
    description:
      "Read focused articles about keeping payment records and preparing for a conversation about Dubai property developer instalments.",
  });
}
export default async function Articles({ searchParams }: Props) {
  const page = Number((await searchParams).page || 1);
  const items = (await records()).filter((i) => i.id !== "grace");
  return (
    <>
      <PageIntro
        eyebrow="Articles"
        title="Developer payment records"
        body="Practical notes for documenting payments and correspondence."
      />
      <section className="section">
        <div className="shell prose">
          {!items.length && (
            <p>
              No articles have been published yet.{" "}
              <a href="/guides/developer-payment-notice-checklist">
                Review the developer payment notice checklist
              </a>{" "}
              in the meantime.
            </p>
          )}
          {items
            .slice((page - 1) * pageSize, page * pageSize)
            .map(({ path, copy }) => (
              <article key={path}>
                <h2>
                  <a href={path}>{copy.title}</a>
                </h2>
                <time dateTime={copy.displayDate}>{copy.displayDate}</time>
                <p>{copy.excerpt}</p>
              </article>
            ))}
          {page > 1 && <a href={url(page - 1)}>Previous articles</a>}{" "}
          {items.length > page * pageSize && (
            <a href={url(page + 1)}>Next articles</a>
          )}
        </div>
      </section>
    </>
  );
}
