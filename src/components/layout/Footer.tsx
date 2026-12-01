import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/config/business";
import { displayHours } from "@/lib/config/hours";

const footerNav: { href: string; label: string; external?: boolean }[] = [
  { href: "/services", label: "Services" },
  { href: business.bookingUrl, label: "Book", external: true },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="hairline-white border-t bg-ink text-surface">
      <div className="mx-auto max-w-[1180px] px-6 py-[72px] lg:py-[104px]">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              Common Lane
            </p>
            <h2 className="mt-3 max-w-xl font-heading text-[40px] font-medium leading-[1.05] tracking-tight lg:text-[50px]">
              Leave looking sharp.
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-7 text-surface/75">
              Book a cut on Common Lane. It takes a couple of taps.
            </p>
          </div>
          <a
            href={business.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-14 items-center justify-center bg-barber px-8 text-[12.5px] font-semibold uppercase tracking-[0.18em] text-surface transition-colors hover:bg-barber-deep"
          >
            Book online
          </a>
        </div>

        <div className="ink-line mt-14 grid gap-12 border-t pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="/images/logo-header-white.png"
              alt="Barber Omer"
              width={64}
              height={64}
              className="h-14 w-14 object-contain"
            />
            <p className="mt-6 font-heading text-[28px] font-medium leading-none tracking-tight">
              Barber Omer
            </p>
            <p className="mt-4 max-w-xs text-[15.5px] leading-7 text-surface/70">
              Traditional Turkish barbering on Common Lane, Kenilworth. Open seven days.
            </p>
            <p className="mt-4 text-[15.5px] leading-7 text-surface/70">
              {business.address.line1}
              <br />
              {business.address.city}
              <br />
              {business.address.postcode}
            </p>
            <a
              href={`tel:${business.phoneTel}`}
              className="mt-4 inline-block text-[15.5px] text-surface hover:text-white"
            >
              {business.phoneDisplay}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              Visit
            </p>
            <nav className="mt-5 flex flex-col gap-3 text-[13px] uppercase tracking-[0.14em] text-surface/80">
              {footerNav.map((item) =>
                item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-surface"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} className="hover:text-surface">
                    {item.label}
                  </Link>
                ),
              )}
              <a
                href={business.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-surface"
              >
                Instagram
              </a>
            </nav>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              Opening hours
            </p>
            <ul className="mt-5 space-y-2 text-sm text-surface/75">
              {displayHours.map((row) => (
                <li key={row.day} className="flex justify-between gap-6">
                  <span>{row.day}</span>
                  <span className="tabular-nums">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="ink-line border-t">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-6 py-6 text-sm text-surface/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Barber Omer</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-surface">
              Privacy Policy
            </Link>
            <Link href="/booking-policy" className="hover:text-surface">
              Booking / Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
