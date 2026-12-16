import {
  buildBreadcrumbJsonLd,
  buildReviewsJsonLd,
  pageMetadata,
} from "@/lib/config/seo";
import type { Metadata } from "next";
import { Reviews } from "@/components/home/Reviews";

export const metadata: Metadata = pageMetadata({
  path: "/reviews",
  title: "Client reviews in Kenilworth",
  description:
    "Reviews of Barber Omer, the Kenilworth barber on Common Lane. Precise cuts, fair prices, and a shop people travel in for.",
});

const reviewsJsonLd = buildReviewsJsonLd();
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Reviews", path: "/reviews" },
]);

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Reviews pageStart />
    </>
  );
}
