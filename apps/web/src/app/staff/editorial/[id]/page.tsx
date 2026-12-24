import { section, editorialId, kindOf } from "@propexit/contracts";
import { redirect, notFound } from "next/navigation";
import { authenticatedFetch } from "@/lib/staff-session";
export default async function Directory({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { id } = await params;
  if (editorialId.safeParse(id).success)
    redirect("/staff/editorial/" + kindOf(id) + "/" + id);
  if (!section.safeParse(id).success) notFound();
  const { page = "1", q = "" } = await searchParams;
  const query = new URLSearchParams({ page, q });
  const res = await authenticatedFetch(
    "/editorial/section/" + id + "?" + query,
  );
  if ([400, 403, 404].includes(res.status)) notFound();
  if (!res.ok) throw Error("Editorial directory unavailable");
  const {
    items,
    more,
  }: {
    items: {
      id: string;
      title: string;
      slug: string;
      currentPath: string | null;
      status: string;
      scheduled: number;
      lastAction: string;
    }[];
    more: boolean;
  } = await res.json();
  const root = "/staff/editorial/" + id;
  const noun = id === "guides" ? "Guide" : "Article";
  return (
    <section className="studio">
      <header>
        <h1>{noun}s</h1>
        <a className="button button--primary" href={root + "/create"}>
          Create {noun}
        </a>
      </header>
      <form role="search">
        <label>
          Find by headline
          <input name="q" defaultValue={q} maxLength={110} />
        </label>
        <button className="button button--primary">Search</button>
      </form>
      {!items.length && <p>No {id} found.</p>}
      {items.map((r) => (
        <article key={r.id}>
          <div>
            <small>
              {r.scheduled ? "Scheduled · " : ""}
              {r.status}
              {r.lastAction === "save" && r.status === "Published"
                ? " · Private edits"
                : ""}
            </small>
            <h2>{r.title}</h2>
            <code>
              /{id}/{r.slug}
            </code>
            {r.status === "Published" && r.currentPath && (
              <p>
                <a href={r.currentPath}>View published page</a>
              </p>
            )}
          </div>
          <a
            aria-label={"Preview and edit " + r.title}
            href={root + "/" + r.id}
          >
            Preview and edit<span> {noun.toLowerCase()}</span>
          </a>
        </article>
      ))}
      <nav>
        {Number(page) > 1 && (
          <a
            href={"?q=" + encodeURIComponent(q) + "&page=" + (Number(page) - 1)}
          >
            Previous
          </a>
        )}{" "}
        {more && (
          <a
            href={"?q=" + encodeURIComponent(q) + "&page=" + (Number(page) + 1)}
          >
            Next
          </a>
        )}
      </nav>
    </section>
  );
}
