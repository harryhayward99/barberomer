import { pageMetadata } from "@/lib/config/seo";
import type { Metadata } from "next";
import { ClubHome } from "@/components/home/ClubHome";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Barber Omer | Barber in Kenilworth — Skin Fades & Cuts",
  description:
    "Kenilworth barber at 40 Common Lane. Skin fades, haircuts and hot towel shaves from £10. A short drive from Leamington Spa, Warwick and Coventry.",
});

export default function HomePage() {
  return (
    <>
      <ClubHome />
    </>
  );
}
