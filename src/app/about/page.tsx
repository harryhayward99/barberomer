import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/config/seo";
import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { HoursStatus } from "@/components/home/HoursStatus";
import { SectionDivider } from "@/components/ui/SectionDivider";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About the Kenilworth barber",
  description:
    "Omer has cut hair in Kenilworth since 2015. Turkish barbering on Common Lane, with clients from Leamington Spa, Warwick and Coventry.",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "About", path: "/about" },
]);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <About pageStart />
      <SectionDivider />
      <HoursStatus />
    </>
  );
}
