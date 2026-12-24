import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/public-seo";
import { guides, services } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/consultation",
    "/faq",
    "/guides",
    ...guides.map(guide => "/guides/" + guide.slug),
    "/how-it-works",
    "/services",
    ...services.map(service => "/services/" + service.slug),
  ];
  return paths.map(path => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/consultation" ? 0.9 : 0.7,
  }));
}
