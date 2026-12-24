import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/public-seo";

export default function robots(): MetadataRoute.Robots {
  const production = process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "") === "https://propexit.ae"
    : process.env.NODE_ENV === "production";
  return production
    ? {
        rules: [{ userAgent: "*", allow: "/" }],
        sitemap: absoluteUrl("/sitemap.xml"),
      }
    : {
        rules: [{ userAgent: "*", disallow: "/" }],
        sitemap: absoluteUrl("/sitemap.xml"),
      };
}
