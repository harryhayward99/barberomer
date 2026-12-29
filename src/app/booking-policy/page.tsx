import { pageMetadata } from "@/lib/config/seo";
import type { Metadata } from "next";
import { bookingPolicy } from "@/lib/config/policy";

export const metadata: Metadata = pageMetadata({
  path: "/booking-policy",
  title: "Booking & cancellation policy",
  description:
    "Deposits, cancellations and booking rules for Barber Omer in Kenilworth — clear terms before you book.",
});

export default function BookingPolicyPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-[72px] pt-10 text-ink sm:pt-12 lg:pb-[104px] lg:pt-14">
      <p className="kicker text-[11.5px] text-[#e05858]">Booking</p>
      <h1 className="display mt-4 text-ink">{bookingPolicy.heading}</h1>
      <p className="mt-6 text-[16px] leading-8 text-ink/75">{bookingPolicy.intro}</p>
      <div className="mt-10 space-y-8">
        {bookingPolicy.sections.map((section) => (
          <div key={section.title}>
            <h2 className="header-wordmark text-[28px] text-ink">{section.title}</h2>
            <p className="mt-3 text-[16px] leading-8 text-ink/75">{section.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
