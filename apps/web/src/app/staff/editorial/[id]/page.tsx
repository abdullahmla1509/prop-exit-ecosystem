import { editorialId, type Copy } from "@propexit/contracts";
import { notFound } from "next/navigation";
import { authenticatedFetch } from "@/lib/staff-session";
import { Body } from "@/components/editorial";
import { Editor } from "./editor";
export default async function Studio({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const key = editorialId.safeParse((await params).id);
  if (!key.success) notFound();
  const res = await authenticatedFetch("/editorial/" + key.data);
  if (res.status === 403) notFound();
  if (!res.ok) throw Error("Unable to load preview");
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
  } = await res.json();
  return (
    <main className="prose">
      <nav>
        <a href="/staff/editorial/grace">Grace period guide</a> ·{" "}
        <a href="/staff/editorial/notice">Notice article</a>
      </nav>
      <h1>Private preview · {data.copy.title}</h1>
      <p>{data.copy.excerpt}</p>
      <Body copy={data.copy} />
      <p>First release (UTC) {data.firstRelease || "—"}</p>
      {data.releases.map((r, i) => (
        <p key={i}>
          {r.path} · {r.starts} to {r.ends || "open"} UTC (latest effective
          version wins)
        </p>
      ))}
      <Editor
        key={data.version}
        id={key.data}
        version={data.version}
        draft={data.copy}
      />
      <h2>Recent changes (UTC)</h2>
      <ol>
        {data.history.map((h) => (
          <li key={h.version}>
            {h.recorded} · {h.operation} ·{" "}
            {h.actor ? "Account " + h.actor : "Migration"}
          </li>
        ))}
      </ol>
    </main>
  );
}
