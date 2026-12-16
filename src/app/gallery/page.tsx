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
    <section className={`bg-cream text-ink ${pageStartPad} ${sectionPadBottom}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <p className="kicker text-[11.5px] text-ink/70">
        The chair
      </p>
      <h1 className="display mt-4 max-w-xl text-ink">
        Sharp fades take patience.
      </h1>
      <p className="mt-5 max-w-md text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
        Real cuts from the Kenilworth chair on Common Lane. Skin fades, crops and hot-towel finishes.
      </p>

      <GalleryGrid />
      </div>
    </section>
  );
}