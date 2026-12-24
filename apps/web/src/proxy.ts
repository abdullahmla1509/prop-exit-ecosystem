import { NextRequest, NextResponse } from "next/server";
import { guides, services } from "@/lib/content";
import { publication, pageSize } from "@propexit/contracts";
import { gzipSync } from "node:zlib";

function error(request: NextRequest, status: 404 | 503) {
  const missing = status === 404;
  const title = missing ? "Page not found" : "Temporarily unavailable";
  return new NextResponse(
    request.method === "HEAD"
      ? null
      : `<!doctype html><html lang="en"><title>${title} | PropExit</title><main><h1>${title}</h1><p>${missing ? "Check the address." : "Please try again in a minute."}</p><a href="/">Home</a> · <a href="/guides">Guides</a> · <a href="/articles">Articles</a> · <a href="/services">Services</a></main></html>`,
    {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
        ...(!missing ? { "Retry-After": "60" } : {}),
      },
    },
  );
}
export async function proxy(request: NextRequest) {
  const { pathname: path, searchParams: q } = request.nextUrl;
  const slug = path.split("/")[2];
  if (path === "/services") return NextResponse.next();
  if (path.startsWith("/services/"))
    return services.some((s) => "/services/" + s.slug === path)
      ? NextResponse.next()
      : error(request, 404);
  if (
    path.startsWith("/guides/") &&
    guides.some((g) => "/guides/" + g.slug === path)
  )
    return NextResponse.next();
  const redirect = (to: string, strip = false) => {
    const url = request.nextUrl.clone();
    url.pathname = to;
    if (strip) url.searchParams.delete("page");
    const res = NextResponse.redirect(url, 308);
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  };
  if (
    q.has("page") &&
    (path === "/guides" || (path === "/articles" && q.get("page") === "1"))
  )
    return redirect(path, true);
  const page = q.get("page") ?? "1";
  if (
    path === "/articles" &&
    (!/^[1-9]\d*$/.test(page) || q.getAll("page").length > 1)
  )
    return error(request, 404);
  if (slug && !/^\/(articles|guides)\/[a-z0-9-]+$/.test(path))
    return error(request, 404);
  try {
    const base = process.env.API_INTERNAL_URL ?? "http://127.0.0.1:3101/v1";
    const response = await fetch(
      base +
        "/editorial/public" +
        (slug ? "?path=" + encodeURIComponent(path) : ""),
      { cache: "no-store", signal: AbortSignal.timeout(3500) },
    );
    if (response.status === 404 && slug) return error(request, 404);
    if (!response.ok) return error(request, 503);
    const data = publication.parse(await response.json());
    if (data.redirect) return redirect(data.redirect);
    if (slug && data.detail?.path !== path) return error(request, 503);
    if (
      path === "/articles" &&
      Number(page) >
        Math.max(
          1,
          Math.ceil(
            data.items.filter((i) => i.id !== "grace").length / pageSize,
          ),
        )
    )
      return error(request, 404);
    // Bound the request-only handoff and replace any client-supplied value.
    const headers = new Headers(request.headers);
    const payload = gzipSync(JSON.stringify(data)).toString("base64");
    if (payload.length > 10000) return error(request, 503);
    headers.set("x-pe-public", payload);
    const res = NextResponse.next({ request: { headers } });
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  } catch {
    return error(request, 503);
  }
}
export const config = {
  matcher: [
    "/services/:path*",
    "/guides/:path*",
    "/articles/:path*",
    "/sitemap.xml",
  ],
};
