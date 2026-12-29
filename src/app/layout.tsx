import {
  buildLocalBusinessJsonLd,
  buildWebsiteJsonLd,
  openGraph,
  rootMetadataExtras,
} from "@/lib/config/seo";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Fraunces, Oswald, Poppins } from "next/font/google";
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
  themeColor: "#1c1815",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Barber Omer | Barber in Kenilworth — Skin Fades & Cuts",
    template: "%s | Barber Omer Kenilworth",
  },
  description:
    "Kenilworth barber at 40 Common Lane. Skin fades, haircuts and hot towel shaves from £10. A short drive from Leamington Spa, Warwick and Coventry.",
  openGraph,
  ...rootMetadataExtras,
  appleWebApp: {
    capable: true,
    title: "Barber Omer",
    statusBarStyle: "black-translucent",
  },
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

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-poppins",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-oswald",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${oswald.variable} ${cormorant.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-cream pb-[calc(4rem+env(safe-area-inset-bottom))] text-ink antialiased sm:pb-24">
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
