import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./brand.css";
import "./globals.css";
import { organizationJsonLd, siteUrl } from "@/lib/public-seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "PropExit | UAE Property Consultations", template: "%s | PropExit" },
  description: "Property consultations across the UAE for off-plan purchases, resales, distress deals, developer payments and settlement discussions.",
  icons: { icon: "/propexit-brand.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
        {children}
      </body>
    </html>
  );
}
