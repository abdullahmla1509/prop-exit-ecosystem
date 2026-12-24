import {socialImagePath} from "@propexit/contracts";
import type { Metadata } from "next";

export const productionOrigin = "https://propexit.ae";
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (process.env.NODE_ENV === "production" ? productionOrigin : "http://localhost:3100"));
export const openGraphImage = "/propexit-brand.webp";

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return siteUrl + (path.startsWith("/") ? path : "/" + path);
}

export function publicMetadata({
  path,
  title,
  description,
  image = openGraphImage,
  imageAlt = "PropExit property consultation", article = false,
  noindex = false,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?:string; article?:boolean;
  noindex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    title,
    description,
    alternates: noindex ? undefined : { canonical: url },
    robots: noindex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: article ? "article" : "website",
      locale: "en_AE",
      siteName: "PropExit",
      title,
      description,
      url,
      images: [{ url: imageUrl, ...(image===openGraphImage||socialImagePath.test(image)?{width:1200,height:630}:{}), alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: "PropExit",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/propexit-brand.webp"),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
