import {
  buildLocalBusinessJsonLd,
  buildWebsiteJsonLd,
  openGraph,
  rootMetadataExtras,
} from "@/lib/config/seo";
import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookWidget } from "@/components/ui/BookWidget";
import { siteUrl } from "@/lib/config/business";
import "@fontsource/inter/400.css";
import "@fontsource/inter/400-italic.css";
import "@fontsource/inter/500.css";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F0E8" },
    { media: "(prefers-color-scheme: dark)", color: "#F5F0E8" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Barber Omer | Barber in Kenilworth — Skin Fades & Cuts",
    template: "%s | Barber Omer Kenilworth",
  },
  description:
    "Turkish barber on Common Lane, Kenilworth. Precision haircuts, skin fades, beard trims and hot towel shaves. Call 07305 421210 or book online.",
  openGraph,
  ...rootMetadataExtras,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const salonJsonLd = buildLocalBusinessJsonLd();
const websiteJsonLd = buildWebsiteJsonLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen bg-cream pb-[calc(4rem+env(safe-area-inset-bottom))] text-ink antialiased sm:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <BookWidget />
      </body>
    </html>
  );
}
