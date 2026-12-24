import { NextRequest, NextResponse } from "next/server";
import { guides, services } from "@/lib/content";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/services/")) {
    let slug = pathname.slice("/services/".length).replace(/\/+$/, "");
    try { slug = decodeURIComponent(slug); } catch { slug = ""; }
    if (!services.some(service => service.slug === slug)) {
      const response = NextResponse.rewrite(new URL("/missing-public", request.url));
      response.headers.set("Cache-Control", "no-store");
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return response;
    }
  }

  if (pathname.startsWith("/guides/")) {
    let slug = pathname.slice("/guides/".length).replace(/\/+$/, "");
    try { slug = decodeURIComponent(slug); } catch { slug = ""; }
    if (!guides.some(guide => guide.slug === slug)) {
      const response = NextResponse.rewrite(new URL("/missing-public", request.url));
      response.headers.set("Cache-Control", "no-store");
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return response;
    }
  }

  if (pathname === "/guides" && request.nextUrl.searchParams.has("page")) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("page");
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/services/:path*", "/guides/:path*", "/guides"],
};
