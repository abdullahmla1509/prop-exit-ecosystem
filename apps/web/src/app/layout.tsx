import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./brand.css";
import "./globals.css";
import { organizationJsonLd, siteUrl } from "@/lib/public-seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "PropExit | Dubai Property Consultations", template: "%s | PropExit" },
  description: "Private Dubai property consultations, off-plan payment support and developer settlement negotiations.",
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
