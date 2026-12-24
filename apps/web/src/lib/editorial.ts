import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { take, readPublic } from "./public-request";
import type { Summary } from "@propexit/contracts";
export const snapshot = cache(async () => {
  const h = await headers();
  const key = h.get("x-pe-public");
  const query = h.get("x-pe-query");
  if (!key || !query) throw Error("Missing editorial request");
  const data = take(key) ?? (await readPublic(query));
  if (!data || data.redirect)
    throw Error("Editorial response changed during rendering");
  return data;
});
export async function records() {
  return (await snapshot()).items;
}
export async function optionalRecords(view = "featured"): Promise<Summary[]> {
  try {
    return (
      (await readPublic("view=" + encodeURIComponent(view), 1200))?.items || []
    );
  } catch {
    return [];
  }
}
