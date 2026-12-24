import {protectedRequest} from "@/lib/protected-request"
import { NextRequest, NextResponse } from "next/server";
import { guides, services } from "@/lib/content";
import { handoff, readPublic } from "@/lib/public-request";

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
  if(/^\/(staff|admin)(\/|$)/.test(path))return protectedRequest(request)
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

  const page = q.get("page") ?? "1";
  if (!slug && path !== "/sitemap.xml") {
    if (!/^[1-9]\d{0,5}$/.test(page) || q.getAll("page").length > 1)
      return error(request, 404);
    if (q.has("page") && page === "1") return redirect(path, true);
  }
  if (slug && !/^\/(articles|guides)\/[a-z0-9-]{1,80}$/.test(path))
    return error(request, 404);
  try {
    const query = slug
      ? "path=" + encodeURIComponent(path)
      : path === "/sitemap.xml"
        ? "view=sitemap"
        : "view=" + path.slice(1) + "&page=" + page;
    const data = await readPublic(query);
    if (!data) return error(request, slug || Number(page) > 1 ? 404 : 503);
    if (data.redirect) return redirect(data.redirect);
    if (slug && data.detail?.path !== path) return error(request, 503);
    const headers = new Headers(request.headers);
    headers.set("x-pe-public", handoff(data));
    headers.set("x-pe-query", query);
    const res = NextResponse.next({ request: { headers } });
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  } catch {
    return error(request, 503);
  }
}
export const config = {
  matcher: ["/admin/:path*","/staff/:path*",
    "/services/:path*",
    "/guides/:path*",
    "/articles/:path*",
    "/sitemap.xml",
  ],
};
