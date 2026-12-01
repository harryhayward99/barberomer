import { business, telHref } from "@/lib/config/business";
import { displayHours } from "@/lib/config/hours";
import { cn, pageStartPad, sectionPadBottom } from "@/lib/utils";

export function ContactBoard() {
  return (
    <section
      id="contact"
      className={cn("bg-[#efe7d8] text-[#20190f]", pageStartPad, sectionPadBottom)}
    >
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
            Kenilworth
          </p>
          <h1 className="mt-3 font-heading text-[40px] font-medium leading-[1.05] tracking-tight lg:text-[50px]">
            Visit the shop
          </h1>
          <p className="mt-4 text-[15.5px] leading-7 text-[#6b5d45]">
            Bookings accepted 24 hours a day, 7 days a week. Call Omer, book online,
            or walk in when you can.
          </p>
        </div>

        <div
          className="mt-12 grid overflow-hidden border bg-[#e5dbc8] sm:grid-cols-[1.1fr_1fr]"
          style={{ borderColor: "rgba(32, 25, 15, 0.16)" }}
        >
          <div className="border-b px-6 py-8 sm:border-b-0 sm:border-r sm:px-9 sm:py-10" style={{ borderColor: "rgba(32, 25, 15, 0.16)" }}>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              Address
            </p>
            <p className="mt-4 font-heading text-[28px] font-semibold leading-none">
              {business.name}
            </p>
            <p className="mt-4 text-[15.5px] leading-7 text-[#6b5d45]">
              {business.address.line1}
              <br />
              {business.address.city}
              <br />
              {business.address.postcode}
            </p>
            <a
              href={telHref()}
              className="mt-5 inline-block font-price text-[30px] leading-none text-[#20190f]"
            >
              {business.phoneDisplay}
            </a>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={business.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center bg-barber px-7 text-[12.5px] font-semibold uppercase tracking-[0.18em] text-surface transition-colors hover:bg-barber-deep"
              >
                Book online
              </a>
              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center border px-7 text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#20190f] transition-colors hover:border-barber hover:text-barber"
                style={{ borderColor: "rgba(32, 25, 15, 0.3)" }}
              >
                Get directions →
              </a>
            </div>
          </div>

          <div className="px-6 py-8 sm:px-9 sm:py-10">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              Opening hours
            </p>
            <ul className="mt-5 space-y-0">
              {displayHours.map((row) => (
                <li
                  key={row.day}
                  className="flex justify-between gap-6 border-b py-2.5 text-sm"
                  style={{ borderBottomColor: "rgba(32, 25, 15, 0.12)" }}
                >
                  <span>{row.day}</span>
                  <span className="tabular-nums text-[#6b5d45]">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-center text-[13px] leading-6 text-[#6b5d45]">
          {business.amenities.join(" · ")}
        </p>

        <div
          className="mt-10 overflow-hidden border"
          style={{ borderColor: "rgba(32, 25, 15, 0.16)" }}
        >
          <iframe
            title="Map to Barber Omer, 40 Common Lane, Kenilworth"
            src={business.mapEmbedUrl}
            className="h-[280px] w-full border-0 grayscale-[20%] lg:h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
