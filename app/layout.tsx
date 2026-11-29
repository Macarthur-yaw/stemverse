import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CtaBanner } from "@/components/blocks/CtaBanner";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { contact, programmeLinks, site } from "@/content/site";
import { subjects } from "@/content/teach";
import "./globals.css";

/** One professional sans for headings and body text: Plus Jakarta Sans. */
const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s" },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "STEM Ghana",
    "coding for kids Ghana",
    "robotics classes Ghana",
    "AI for kids",
    "data science for students",
    "cybersecurity for students",
    "weekend coding classes",
    "online coding classes Ghana",
    "STEM summer school Ghana",
    "STEM programmes for schools",
    "robotics kits Ghana",
    "JHS SHS coding",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export const viewport: Viewport = {
  themeColor: "#C21D36",
};

// Structured data for search engines: the organisation, the website, and what it teaches.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      description: site.description,
      url: site.url,
      logo: `${site.url}/apple-icon.png`,
      image: `${site.url}/og-image.png`,
      email: contact.email,
      telephone: contact.phoneDisplay.replace(/\s/g, ""),
      sameAs: [contact.tiktokUrl],
      address: { "@type": "PostalAddress", addressCountry: "GH" },
      areaServed: { "@type": "Country", name: "Ghana" },
      knowsAbout: subjects.map((s) => s.name),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: contact.phoneDisplay.replace(/\s/g, ""),
        email: contact.email,
        areaServed: "GH",
        availableLanguage: ["English"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "STEM programmes",
        itemListElement: programmeLinks.map((p) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: p.label, description: p.description, url: `${site.url}${p.href}` },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-GB",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={bodyFont.variable} data-scroll-behavior="smooth">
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
        <CtaBanner />
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
