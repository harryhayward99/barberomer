import { pageMetadata } from "@/lib/config/seo";
import type { Metadata } from "next";
import { ClubHome } from "@/components/home/ClubHome";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Barber Omer | Barber in Kenilworth — Skin Fades & Cuts",
  description:
    "Turkish barber on Common Lane, Kenilworth. Precision haircuts, skin fades, beard trims and hot towel shaves from £10. Call 07305 421210 or book online.",
});

export default function HomePage() {
  return (
    <>
      <ClubHome />
    </>
  );
}
