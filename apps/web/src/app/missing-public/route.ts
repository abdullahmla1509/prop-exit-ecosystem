import { NextResponse } from "next/server";

function recoveryHtml() {
  return `<!doctype html><html lang="en"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>Page not found | PropExit</title><meta name="robots" content="noindex, nofollow"/><meta name="description" content="The requested PropExit service or guide could not be found."/></head><body><main id="main"><h1>Page not found</h1><p>The requested service or guide could not be found.</p><nav aria-label="Recovery links"><a href="/">Back to home</a> <a href="/services">View services</a> <a href="/guides">View guides</a></nav></main></body></html>`;
}

export function GET() {
  return new NextResponse(recoveryHtml(), {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-cache, no-store, max-age=0, must-revalidate",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export function HEAD() {
  return new NextResponse(null, {
    status: 404,
    headers: {
      "Cache-Control": "private, no-cache, no-store, max-age=0, must-revalidate",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
