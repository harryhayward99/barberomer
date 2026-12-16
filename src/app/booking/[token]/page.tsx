import type { Metadata } from "next";
import { ManageBooking } from "@/components/booking/ManageBooking";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Manage booking",
};

export default async function ManageBookingPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return (
    <section className="bg-[#1c1c1c] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-3xl rounded-[16px] bg-[#f6f3ee] px-5 py-8 text-ink sm:px-10 sm:py-12">
        <ManageBooking token={token} />
      </div>
    </section>
  );
}
