import { randomUUID } from "node:crypto";
import { editorialId, section, kindOf, type Copy } from "@propexit/contracts";
import { asMarkdown } from "@propexit/contracts/dist/markdown";
import { notFound } from "next/navigation";
import { authenticatedFetch } from "@/lib/staff-session";
import { Body } from "@/components/editorial";
import { Editor } from "../editor";
export default async function Studio({
  params,
}: {
  params: Promise<{ id: string; record: string }>;
}) {
  const { id, record } = await params;
  const target = section.safeParse(id);
  if (!target.success) notFound();
  const kind = target.data;
  const create = record === "create";
  if (
    !create &&
    (!editorialId.safeParse(record).success || kindOf(record) !== kind)
  )
    notFound();
  const response = await authenticatedFetch(
    create
      ? "/editorial/access/check"
      : "/editorial/section/" + kind + "/" + record,
  );
  if ([403, 404].includes(response.status)) notFound();
  if (!response.ok) throw Error("Editorial service unavailable");
  const noun = kind === "guides" ? "Guide" : "Article";
  const data: {
    copy: Copy;
    version: number;
    firstRelease: string | null;
    history: {
      actor: number;
      operation: string;
      recorded: string;
      version: number;
    }[];
    releases: { path: string; starts: string; ends: string | null }[];
  } | null = create ? null : await response.json();
  const draft: Copy = data
    ? {
        ...data.copy,
        markdown: asMarkdown(data.copy),
        sections: [],
        sources: [],
      }
    : {
        author: "PropExit",
        title: "",
        slug: "",
        excerpt: "",
        markdown: "",
        sections: [],
        sources: [],
        related: [],
        service: false,
        featured: false,
      };
  return (
    <section className="studio">
      <a href={"/staff/editorial/" + kind}>All {kind}</a>
      <h1>
        {create ? "Create" : "Edit"} {noun}
      </h1>
      {data && (
        <details open>
          <summary>Saved draft · Private preview</summary>
          <div className="prose">
            <h2>Private preview · {data.copy.title}</h2>
            <p>{data.copy.excerpt}</p>
            <Body copy={data.copy} />
          </div>
        </details>
      )}
      <Editor
        kind={kind}
        id={create ? undefined : record}
        creationKey={randomUUID()}
        version={data?.version || 0}
        draft={draft}
      />
      {data && (
        <details>
          <summary>Publication and change history (UTC)</summary>
          <p>First release {data.firstRelease || "—"}</p>
          {data.releases.map((r, i) => (
            <p key={i}>
              {r.path} · {r.starts} to {r.ends || "open"} (latest effective
              version wins)
            </p>
          ))}
          <ol>
            {data.history.map((h) => (
              <li key={h.version}>
                {h.recorded} · {h.operation} ·{" "}
                {h.actor ? "Account " + h.actor : "Migration"}
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  );
}
