import type { Metadata } from "next";
import { CallButton } from "@/components/ui/CallButton";
import { confirmBooking } from "@/lib/booking/confirm";
import { getBookingBySession, getBookingByToken } from "@/lib/booking/store";
import { getStripe } from "@/lib/booking/stripe";
import { formatFriendlyDateTime } from "@/lib/booking/time";
import { business } from "@/lib/config/business";
import { formatPrice } from "@/lib/config/services";
import { btnSecondaryClass } from "@/lib/utils";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "You're booked",
};

export default async function ConfirmedPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string; token?: string }>;
}) {
  const params = await searchParams;
  let booking = params.token ? await getBookingByToken(params.token) : null;

  if (!booking && params.session_id) {
    booking = await getBookingBySession(params.session_id);
    const stripe = getStripe();
    if (stripe && booking && booking.status !== "confirmed") {
      const session = await stripe.checkout.sessions.retrieve(params.session_id);
      if (session.payment_status === "paid" && session.metadata?.bookingId) {
        booking = await confirmBooking(session.metadata.bookingId, session.id);
      }
    }
  }

  if (!booking || booking.status !== "confirmed") {
    return (
      <section className="mx-auto max-w-3xl px-6 py-[72px] text-surface sm:px-8">
        <h1 className="display text-surface">Payment still pending.</h1>
        <p className="mt-5 text-lg text-surface/75">
          If you have just paid, give it a moment and refresh. If anything looks
          wrong, call Omer and he will sort it.
        </p>
        <div className="mt-8">
          <CallButton />
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-[72px] text-surface sm:px-8">
      <p className="kicker text-[11.5px] text-[#e05858]">
        Confirmed
      </p>
      <h1 className="display mt-4 text-surface">
        You&apos;re booked.
      </h1>
      <p className="mt-8 text-2xl">{booking.serviceName}</p>
      <p className="mt-3 text-lg text-surface/75">{formatFriendlyDateTime(booking.startIso)}</p>
      <p className="mt-8 leading-8 text-surface/75">
        Barber Omer
        <br />
        {business.address.line1}
        <br />
        {business.address.city}
        <br />
        {business.address.postcode}
      </p>
      <p className="mt-8 text-lg">
        Deposit paid: {formatPrice(booking.depositPence)}
        <br />
        Remaining at appointment: {formatPrice(booking.remainingPence)}
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <CallButton />
        <a
          href={`/api/calendar/${booking.token}`}
          className={btnSecondaryClass}
        >
          Add to calendar
        </a>
      </div>
      <div className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:gap-6">
        <a href={`/booking/${booking.token}`} className="underline underline-offset-4">
          Reschedule appointment
        </a>
        <a href={`/booking/${booking.token}`} className="underline underline-offset-4">
          Cancel appointment
        </a>
      </div>
    </section>
  );
}
