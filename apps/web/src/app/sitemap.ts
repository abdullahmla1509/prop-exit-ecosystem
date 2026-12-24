import { pageSize } from "@propexit/contracts";
import { records } from "@/lib/editorial";
export const dynamic = "force-dynamic";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/public-seo";
import { guides, services } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await records();
  const pages = Math.ceil(
    entries.filter((r) => r.id !== "grace").length / pageSize,
  );
  const paths = [
    "/",
    "/about",
    "/articles",
    ...Array.from(
      { length: Math.max(0, pages - 1) },
      (_, i) => "/articles?page=" + (i + 2),
    ),
    ...entries.map((e) => e.path),
    "/consultation",
    "/faq",
    "/guides",
    ...guides.map((guide) => "/guides/" + guide.slug),
    "/how-it-works",
    "/services",
    ...services.map((service) => "/services/" + service.slug),
  ];
  return paths.map((path) => ({
    lastModified: entries.find((e) => e.path === path)?.modified,
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/consultation" ? 0.9 : 0.7,
  }));
}
