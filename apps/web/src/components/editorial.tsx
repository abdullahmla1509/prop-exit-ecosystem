import { notFound } from "next/navigation";
import { records, snapshot } from "@/lib/editorial";
import {
  publicMetadata,
  breadcrumbJsonLd,
  absoluteUrl,
  openGraphImage,
} from "@/lib/public-seo";
import type { Copy } from "@propexit/contracts";
import { PageIntro, ConsultationCta } from "./service-ui";

async function detail(path: string) {
  const { detail } = await snapshot();
  return detail?.path === path ? detail : notFound();
}
export async function editorialMetadata(path: string) {
  const { copy: c, id } = await detail(path);
  return publicMetadata({
    path,
    title: c.seoTitle || c.title,
    description: c.description || c.excerpt,
    image: c.image?.url,
    imageAlt: c.image?.alt,
    article: id !== "grace",
  });
}
export function Body({ copy: c }: { copy: Copy }) {
  function sources(anchor?: string) {
    const links = c.sources.filter((s) => s.anchor === anchor);
    return links.length ? (
      <>
        {!anchor && <h2>Sources</h2>}
        <ul>
          {links.map((s, i) => (
            <li key={i}>
              <a href={s.url}>{s.label}</a> ({s.publisher})
            </li>
          ))}
        </ul>
      </>
    ) : null;
  }
  return (
    <>
      <p>
        By {c.author}
        {c.displayDate && (
          <>
            {" "}
            · <time dateTime={c.displayDate}>{c.displayDate}</time>
          </>
        )}
      </p>
      {c.sections.map((s) => (
        <section key={s.anchor}>
          <h2 id={s.anchor}>{s.heading}</h2>
          {s.list ? (
            <ul>
              {s.lines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          ) : (
            s.lines.map((line, i) => <p key={i}>{line}</p>)
          )}
          {sources(s.anchor)}
        </section>
      ))}
      {sources()}
    </>
  );
}
export async function EditorialDetail({ path }: { path: string }) {
  const { copy: c, id, modified } = await detail(path);
  const article = id !== "grace";
  const directory = article ? "Articles" : "Guides";
  const parent = article ? "/articles" : "/guides";
  const links = (await records()).filter(
    (r) =>
      r.id !== id && (c.related.includes(r.id) || r.copy.related.includes(id)),
  );
  const schema = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: directory, path: parent },
      { name: c.title, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": article ? "Article" : "WebPage",
      url: absoluteUrl(path),
      headline: c.title,
      description: c.excerpt,
      author: {
        "@type": "Organization",
        name: c.author,
        "@id": absoluteUrl("/#organization"),
      },
      datePublished: c.displayDate,
      dateModified: modified,
      image: absoluteUrl(c.image?.url || openGraphImage),
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <PageIntro
        eyebrow={article ? "Article" : "Developer payments"}
        title={c.title}
        body={c.excerpt}
      />
      <section className="section">
        <article className="shell prose">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a> / <a href={parent}>{directory}</a> / {c.title}
          </nav>
          <Body copy={c} />
          {modified && (
            <p>
              Updated{" "}
              <time dateTime={modified}>
                {new Intl.DateTimeFormat("en-GB", {
                  timeZone: "Asia/Dubai",
                  dateStyle: "long",
                }).format(new Date(modified))}
              </time>
            </p>
          )}
          {c.service && (
            <p>
              <a href="/services/developer-grace-period">
                Discuss a developer grace period
              </a>
            </p>
          )}
          {links.map((r) => (
            <p key={r.id}>
              <a href={r.path}>{r.copy.title}</a>
            </p>
          ))}
        </article>
      </section>
      <ConsultationCta />
    </>
  );
}
