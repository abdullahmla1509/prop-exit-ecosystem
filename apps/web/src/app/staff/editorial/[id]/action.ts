"use server";
import { authenticatedFetch } from "@/lib/staff-session";
import {
  section,
  editorialId,
  kindOf,
  type Section,
} from "@propexit/contracts";

export async function submit(
  kind: Section,
  id: string | undefined,
  body: unknown,
) {
  const root = "/editorial/section/" + section.parse(kind);
  if (id && kindOf(editorialId.parse(id)) !== kind)
    return { error: "Incorrect section" };
  const res = await authenticatedFetch(root + (id ? "/" + id : ""), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok)
    return { error: String(data.message || "Unable to save this record.") };
  return { id: String(id || data.id) };
}
export async function choices(kind: Section, query: string) {
  const res = await authenticatedFetch(
    "/editorial/section/" +
      section.parse(kind) +
      "?q=" +
      encodeURIComponent(query),
  );
  if (!res.ok) throw Error("Access denied");
  return (await res.json()).items as { id: string; title: string }[];
}
