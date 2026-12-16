import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/config/seo";
import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/booking/BookingWizard";

export const metadata: Metadata = pageMetadata({
  path: "/book",
  title: "Book a haircut in Kenilworth",
  description:
    "Book a haircut, skin fade or beard trim with Barber Omer in Kenilworth. Choose a service, pick a time and pay a 25% deposit online.",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Book", path: "/book" },
]);

function BookInner({
  searchParams,
}: {
  searchParams: { service?: string; cancelled?: string };
}) {
  return (
    <section className="bg-[#1c1c1c] px-5 py-10 sm:px-8 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {searchParams.cancelled && (
        <p className="mb-8 rounded-2xl border border-line px-4 py-3 text-sm">
          Payment was cancelled. That time has not been held. You can try again
          whenever you are ready.
        </p>
      )}
      <div className="mx-auto max-w-3xl rounded-[16px] bg-[#f6f3ee] px-5 py-8 text-ink sm:px-10 sm:py-12">
        <BookingWizard initialServiceId={searchParams.service} />
      </div>
    </section>
  );
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; cancelled?: string }>;
}) {
  const params = await searchParams;
  return (
    <Suspense>
      <BookInner searchParams={params} />
    </Suspense>
  );
}
