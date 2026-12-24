import { pageSize } from "@propexit/contracts";
import { snapshot } from "@/lib/editorial";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/public-seo";
import { guides, services } from "@/lib/content";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { registry } = await snapshot();
  if (!registry) throw Error("Incomplete registry");
  const paths = new Map<string, string | undefined>();
  for (const p of [
    "/",
    "/about",
    "/articles",
    "/consultation",
    "/faq",
    "/guides",
    "/how-it-works",
    "/services",
    ...guides.map((g) => "/guides/" + g.slug),
    ...services.map((s) => "/services/" + s.slug),
  ])
    paths.set(p, undefined);
  for (const { path, modified } of registry) paths.set(path, modified);
  for (const dir of ["/articles", "/guides"]) {
    const pages = Math.ceil(
      registry.filter((r) => r.path.startsWith(dir + "/")).length / pageSize,
    );
    for (let i = 2; i <= pages; i++) paths.set(dir + "?page=" + i, undefined);
  }
  return Array.from(paths, ([path, lastModified]) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/consultation" ? 0.9 : 0.7,
  }));
}
