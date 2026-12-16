import { NearbyAreas } from "@/components/home/NearbyAreas";
import { business, telHref } from "@/lib/config/business";
import { displayHours } from "@/lib/config/hours";
import { cn, pageStartPad, sectionPadBottom } from "@/lib/utils";

export function ContactBoard() {
  return (
    <section
      id="contact"
      className={cn("bg-cream text-ink", pageStartPad, sectionPadBottom)}
    >
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="kicker text-[11.5px] text-ink/70">
            Kenilworth
          </p>
          <h1 className="display mt-3 text-ink">
            Visit the shop
          </h1>
          <p className="mt-4 text-[15.5px] leading-7 text-ink/70">
            Bookings accepted 24 hours a day, 7 days a week. Call Omer, book online,
            or walk in when you can.
          </p>
        </div>

        <div
          className="mt-12 grid overflow-hidden rounded-[16px] border border-ink/10 bg-surface sm:grid-cols-[1.1fr_1fr]"
        >
          <div className="border-b border-ink/10 px-6 py-8 sm:border-b-0 sm:border-r sm:px-9 sm:py-10">
            <p className="kicker text-[11.5px] text-[#e05858]">
              Address
            </p>
            <p className="header-wordmark mt-4 text-[28px] text-ink">
              {business.name}
            </p>
            <p className="mt-4 text-[15.5px] leading-7 text-ink/70">
              {business.address.line1}
              <br />
              {business.address.city}
              <br />
              {business.address.postcode}
            </p>
            <a
              href={telHref()}
              className="mt-5 inline-block font-price text-[30px] leading-none text-ink"
            >
              {business.phoneDisplay}
            </a>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={business.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn inline-flex min-h-12 items-center justify-center rounded-full bg-barber px-7 text-[12px] text-surface transition-colors duration-300 hover:bg-barber-deep"
              >
                <span className="hero-btn-label">Book online</span>
              </a>
              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-btn inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[12px] text-ink shadow-[inset_0_0_0_1px_rgba(28,24,21,0.28)] transition-colors duration-300 hover:bg-ink/5 hover:text-[#e05858]"
              >
                <span className="hero-btn-label">Directions</span>
              </a>
            </div>
          </div>

          <div className="px-6 py-8 sm:px-9 sm:py-10">
            <p className="kicker text-[11.5px] text-[#e05858]">
              Opening hours
            </p>
            <ul className="mt-5 space-y-0">
              {displayHours.map((row) => (
                <li
                  key={row.day}
                  className="flex justify-between gap-6 border-b border-ink/10 py-2.5 text-sm"
                >
                  <span>{row.day}</span>
                  <span className="tabular-nums text-ink/60">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-center text-[13px] leading-6 text-ink/60">
          {business.amenities.join(" · ")}
        </p>

        <div className="mt-10">
          <NearbyAreas align="center" />
        </div>

        <div
          className="mt-10 overflow-hidden rounded-[16px] border border-ink/10"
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
