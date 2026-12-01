import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/config/seo";
import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { pageStartPad, sectionPadBottom } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  path: "/gallery",
  title: "Haircut gallery — fades & crops",
  description:
    "Skin fades, textured crops and clean lineups from Barber Omer's chair in Kenilworth — real men's haircuts from Common Lane.",
  image: "/images/cuts/cut-textured-fade.png",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Gallery", path: "/gallery" },
]);

export default function GalleryPage() {
  return (
    <section
      className={`mx-auto max-w-7xl px-5 sm:px-8 ${pageStartPad} ${sectionPadBottom}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
        The chair
      </p>
      <h1 className="mt-4 max-w-xl font-heading text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.05] tracking-tight">
        Sharp fades take patience.
      </h1>
      <p className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg sm:leading-8">
        Real cuts from Common Lane. Skin fades, crops and hot-towel finishes.
      </p>

      <GalleryGrid />
    </section>
  );
}