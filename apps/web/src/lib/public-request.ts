import { randomUUID } from "node:crypto";
import { publication } from "@propexit/contracts";
type Payload = ReturnType<typeof publication.parse>;
// Node proxy and App Router run in one process in standalone. Each request
// gets a single-use handle. A split-worker host can repeat the public read.
const scope = globalThis as typeof globalThis & {
  pePending?: Map<string, Payload>;
};
const pending = (scope.pePending ??= new Map<string, Payload>());
export function handoff(data: Payload) {
  if (pending.size >= 256) throw Error("Too many pending renders");
  const key = randomUUID();
  pending.set(key, data);
  setTimeout(() => pending.delete(key), 10000).unref();
  return key;
}
export function take(key: string) {
  const data = pending.get(key);
  pending.delete(key);
  return data;
}
export async function readPublic(query: string, timeout = 3500) {
  const base = process.env.API_INTERNAL_URL ?? "http://127.0.0.1:3101/v1";
  const response = await fetch(base + "/editorial/public?" + query, {
    cache: "no-store",
    signal: AbortSignal.timeout(timeout),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw Error("Editorial service unavailable");
  return publication.parse(await response.json());
}
