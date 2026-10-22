import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ClosingBanner } from "@/components/blocks/ClosingBanner";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { contact, site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export const viewport: Viewport = {
  themeColor: "#1747E6",
};

// EducationalOrganization structured data for search engines.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/og-image.png`,
  email: contact.email,
  telephone: contact.phoneDisplay.replace(/\s/g, ""),
  foundingDate: String(site.since),
  sameAs: [contact.tiktokUrl],
  address: { "@type": "PostalAddress", addressCountry: "GH" },
  areaServed: { "@type": "Country", name: "Ghana" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SiteHeader />
        <main id="main">{children}</main>
        <ClosingBanner />
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
