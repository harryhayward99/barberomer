import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/config/seo";
import type { Metadata } from "next";
import { ServicesList } from "@/components/home/ServicesList";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Haircut & skin fade prices in Kenilworth",
  description:
    "Haircut, skin fade and hot towel shave prices at Barber Omer, Kenilworth. The Common Lane shop is a short drive from Leamington Spa and Warwick.",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Services & prices", path: "/services" },
]);

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ServicesList
        pageStart
        heading="Prices & Services"
        intro="Haircuts, skin fades and hot-towel work at 40 Common Lane, Kenilworth. The price on the menu is the price you pay."
      />
    </>
  );
}
