import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { gunzipSync } from "node:zlib";
import { publication, type Summary } from "@propexit/contracts";
import { api } from "./api";
export const snapshot = cache(async () => {
  const data = (await headers()).get("x-pe-public");
  if (!data) throw Error("Missing editorial response");
  return publication.parse(
    JSON.parse(
      gunzipSync(Buffer.from(data, "base64"), {
        maxOutputLength: 40000,
      }).toString(),
    ),
  );
});
export async function records() {
  return (await snapshot()).items;
}
export async function optionalRecords(): Promise<Summary[]> {
  try {
    const response = await api("/editorial/public", {
      signal: AbortSignal.timeout(1200),
    });
    if (response.ok) return publication.parse(await response.json()).items;
  } catch {}
  return [];
}
