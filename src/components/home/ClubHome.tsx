import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { CalendarDays, Scissors } from "lucide-react";
import { CraftCarousel } from "@/components/home/CraftCarousel";
import { ServicesList } from "@/components/home/ServicesList";
import { Reviews } from "@/components/home/Reviews";
import { business, telHref } from "@/lib/config/business";
import { displayHours } from "@/lib/config/hours";
import { aboutImage } from "@/lib/config/images";

const craft = [
  {
    n: "01",
    title: "Hot-towel finish",
    text: "A close wet shave and a hot towel, finished calm and clean.",
  },
  {
    n: "02",
    title: "Precision lines",
    text: "Fades and line-ups shaped to your hair and your face.",
  },
  {
    n: "03",
    title: "Your cut, not a template",
    text: "Bring a photo or say what you want. The cut follows you.",
  },
];

type StatItem =
  | { label: string; Icon: LucideIcon; iconSrc?: never; size?: number }
  | { label: string; iconSrc: string; Icon?: never; size?: number };

const stats: StatItem[] = [
  { label: "Precision haircuts", Icon: Scissors, size: 25 },
  { label: "Skin fades", iconSrc: "/images/icons/razor.png", size: 27 },
  { label: "Beard work", iconSrc: "/images/icons/beard.png", size: 27 },
  { label: "7 days a week", Icon: CalendarDays },
];

function StatIcon({
  Icon,
  iconSrc,
  size = 24,
}: {
  Icon?: LucideIcon;
  iconSrc?: string;
  size?: number;
}) {
  if (iconSrc) {
    return (
      <span
        className="block bg-barber"
        style={{
          width: size,
          height: size,
          maskImage: `url(${iconSrc})`,
          WebkitMaskImage: `url(${iconSrc})`,
          maskMode: "alpha",
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
        aria-hidden
      />
    );
  }

  if (!Icon) return null;

  return (
    <Icon
      className="text-barber"
      width={size}
      height={size}
      strokeWidth={1.5}
      aria-hidden
    />
  );
}

export function ClubHome() {
  return (
    <>
      <section className="relative h-[100svh] overflow-hidden">
        <Image
          src="/images/hero-mobile.png"
          alt="A close fade being finished with scissors and a comb"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] sm:hidden"
        />
        <Image
          src="/images/hero-desktop.jpg"
          alt="Hot towel finish and skin fade in the Kenilworth chair"
          fill
          sizes="100vw"
          className="hidden object-cover object-right sm:block"
        />
        <div
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink/75 via-ink/30 to-transparent sm:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-ink from-[8%] via-ink/55 via-[42%] to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[32%] bg-gradient-to-b from-ink via-ink/75 to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 pt-[calc(5.5rem+env(safe-area-inset-top))] sm:justify-center sm:px-8 sm:pb-8 sm:pt-[calc(6.5rem+env(safe-area-inset-top))]">
          <p className="text-[12.5px] font-medium uppercase leading-none tracking-[0.22em] text-surface/75 sm:text-[13.5px]">
            Kenilworth
            <span
              className="hero-sep mx-[0.45em] inline-block rounded-full bg-barber"
              aria-hidden
            />
            Warwickshire
            <span
              className="hero-sep mx-[0.45em] inline-block rounded-full bg-barber"
              aria-hidden
            />
            Since {business.established}
          </p>
          <h1 className="mt-3 font-heading text-[clamp(2.35rem,5.4vw,4.25rem)] font-medium leading-[0.95] tracking-[-0.03em] text-surface sm:mt-4">
            <span className="block">Modern Turkish</span>
            <span className="mt-1 block">Barbering</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-surface/80 sm:mt-5 sm:text-lg sm:leading-8">
            Experience the art of Turkish barbering. Precision haircuts, skin
            fades and traditional grooming in Kenilworth.
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-surface/80 sm:mt-5">
            <span className="tracking-[0.14em] text-[#e4c15a]" aria-hidden>
              ★★★★★
            </span>
            <span className="font-semibold text-surface">{business.rating}</span>
            <span>from 120+ Google reviews</span>
          </p>
          <div className="mt-4 hidden flex-col gap-3 sm:mt-5 sm:flex sm:flex-row">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center justify-center bg-barber px-8 text-[13px] font-semibold uppercase tracking-[0.18em] text-surface transition-colors hover:bg-barber-deep"
            >
              Book online
            </a>
            <a
              href="#services"
              className="hero-outline inline-flex min-h-14 items-center justify-center px-8 text-[13px] font-semibold uppercase tracking-[0.18em] text-surface transition-colors hover:bg-surface/10"
            >
              View the menu
            </a>
          </div>
        </div>
      </section>

      <section className="stats-strip text-surface" aria-label="At a glance">
        <ul className="stats-strip-grid mx-auto max-w-7xl">
          {stats.map(({ label, Icon, iconSrc, size }) => (
            <li key={label} className="stats-strip-item">
              <StatIcon Icon={Icon} iconSrc={iconSrc} size={size} />
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-surface/80">
                {label}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="craft" className="bg-ink text-surface">
        <div className="craft-split mx-auto max-w-[1180px] px-6 py-[72px] lg:py-[104px]">
          <div className="craft-media">
            <CraftCarousel />
          </div>
          <div className="craft-copy">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              The craft
            </p>
            <h2 className="mt-4 font-heading text-[40px] font-medium leading-[1.05] tracking-tight lg:text-[50px]">
              A proper cut,
              <br />
              not a rush.
            </h2>
            <span className="craft-rule" aria-hidden />
            <p className="craft-lead">
              “Brought from overseas right to Kenilworth. You sit back, we handle
              every detail, and you leave looking sharp and feeling brand new.”
            </p>
            <ul className="craft-pts">
              {craft.map((item) => (
                <li key={item.n}>
                  <span className="num">{item.n}</span>
                  <div>
                    <b>{item.title}</b>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center bg-barber px-7 text-[12.5px] font-semibold uppercase tracking-[0.18em] text-surface transition-colors hover:bg-barber-deep"
            >
              Book the Gold Package
            </a>
          </div>
        </div>
      </section>

      <ServicesList
        heading="Prices & Services"
        intro="Pick a service and book that time. The price on the menu is the price you pay."
      />

      <Reviews heading="Rated 4.9 in Kenilworth" />

      <section className="bg-cream">
        <div className="mx-auto max-w-[1180px] px-6 pb-[72px] lg:pb-[104px]">
          <Link href="/about" className="barber-card">
            <span className="barber-card-top">
              <span className="img">
                <Image
                  src={aboutImage.src}
                  alt={aboutImage.alt}
                  fill
                  sizes="(min-width: 720px) 160px, 112px"
                  className="object-cover"
                  style={{ objectPosition: "32% 22%" }}
                />
              </span>
              <span className="intro">
                <span className="tagline">Barber · Kenilworth</span>
                <h2>Omer</h2>
              </span>
            </span>
            <span className="body">
              <p className="desc">
                Cutting on Common Lane since {business.established}. Precise
                fades, beard work and a hot-towel finish — with the time taken
                to get it right.
              </p>
              <span className="btn">About Omer →</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-surface">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-[72px] lg:grid-cols-2 lg:gap-16 lg:py-[104px]">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              Kenilworth
            </p>
            <h2 className="mt-3 font-heading text-[40px] font-medium leading-[1.05] tracking-tight lg:text-[50px]">
              Visit the shop
            </h2>
            <ul className="mt-8 max-w-sm divide-y divide-ink/10">
              {displayHours.map((row) => (
                <li key={row.day} className="flex justify-between gap-6 py-2.5 text-sm">
                  <span>{row.day}</span>
                  <span className="tabular-nums text-muted">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <p className="text-lg leading-8">
              {business.address.line1}
              <br />
              {business.address.city}, {business.address.postcode}
            </p>
            <a href={telHref()} className="mt-4 text-lg text-barber hover:text-barber-deep">
              {business.phoneDisplay}
            </a>
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink"
            >
              Get directions →
            </a>
            <div className="mt-8 min-h-[280px] flex-1 overflow-hidden border border-ink/10">
              <iframe
                title="Map to Barber Omer, 40 Common Lane, Kenilworth"
                src={business.mapEmbedUrl}
                className="h-full min-h-[280px] w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
