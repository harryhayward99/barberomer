import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  contactFaqs,
  pageMetadata,
} from "@/lib/config/seo";
import type { Metadata } from "next";
import { ContactBoard } from "@/components/contact/ContactBoard";
import { ContactFaq } from "@/components/contact/ContactFaq";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact & directions — Common Lane",
  description:
    "Visit Barber Omer at 40 Common Lane, Kenilworth CV8 2EQ. A short drive from Leamington Spa, Warwick and Coventry. Call 07305 421210.",
});

const faqJsonLd = buildFaqJsonLd([...contactFaqs]);
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Contact", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ContactBoard />
      <ContactFaq />
    </>
  );
}
