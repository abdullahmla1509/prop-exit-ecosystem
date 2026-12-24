import "server-only";

export function api(path: string, options: RequestInit = {}) {
  const base = process.env.API_INTERNAL_URL ?? "http://127.0.0.1:3101/v1";
  return fetch(base + path, {
    ...options,
    cache: "no-store",
    signal: options.signal ?? AbortSignal.timeout(8_000),
  });
}

export const jsonHeaders = { "content-type": "application/json" };
export const bearer = (token: string) => ({ authorization: "Bearer " + token });
