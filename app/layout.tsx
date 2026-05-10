import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { siteInfo } from "@/lib/siteInfo";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karnation Intimate Apparel | Bra Fitting Studio — Twin Falls, ID",
  description: siteInfo.description,
  metadataBase: new URL(siteInfo.url),
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "MedicalBusiness"],
      "@id": `${siteInfo.url}/#business`,
      name: siteInfo.name,
      url: siteInfo.url,
      telephone: siteInfo.phone,
      email: siteInfo.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "649 Blue Lakes Blvd N",
        addressLocality: siteInfo.city,
        addressRegion: siteInfo.state,
        postalCode: siteInfo.zip,
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteInfo.coordinates.lat,
        longitude: siteInfo.coordinates.lng,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
          opens: "11:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Thursday", "Friday", "Saturday"],
          opens: "11:00",
          closes: "19:00",
        },
      ],
      image: `${siteInfo.url}/og-image.jpg`,
      priceRange: siteInfo.priceRange,
      description: siteInfo.description,
      foundingDate: siteInfo.founded,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-text">
        {/* Phase 1 — Accessibility: Skip to main content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-white px-4 py-2 rounded shadow"
        >
          Skip to main content
        </a>

        <JsonLd schema={localBusinessSchema} />

        <Nav />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
