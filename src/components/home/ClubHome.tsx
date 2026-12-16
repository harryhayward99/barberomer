import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { CalendarDays, Scissors } from "lucide-react";
import { CraftCarousel } from "@/components/home/CraftCarousel";
import { NearbyAreas } from "@/components/home/NearbyAreas";
import { Rise } from "@/components/ui/Rise";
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
        className="block bg-[#e05858]"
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
      className="text-[#e05858]"
      width={size}
      height={size}
      strokeWidth={1.5}
      aria-hidden
    />
  );
}

export function ClubHome() {
  return (
    <div className="home-landing">
      <div className="bg-cream">
      <section className="hero-frame relative h-[100svh] overflow-visible bg-cream sm:overflow-hidden">
        <Rise
          unveil
          className="absolute inset-[10px] overflow-hidden rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:inset-0 sm:rounded-none sm:shadow-none"
        >
        <Image
          src="/images/hero-mobile.png"
          alt="A close fade being finished with scissors and a comb"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] brightness-[1.04] saturate-[1.2] sm:hidden"
        />
        <Image
          src="/images/hero-desktop.jpg"
          alt="Hot towel finish and skin fade in the Kenilworth chair"
          fill
          sizes="100vw"
          className="hidden object-cover object-right brightness-[0.72] saturate-[0.4] sm:block"
        />
        <div
          className="pointer-events-none absolute inset-0 sm:hidden"
          style={{
            background:
              "radial-gradient(ellipse 124% 78% at 50% 26%, transparent 0%, transparent 24%, rgba(0,0,0,0.58) 50%, rgba(0,0,0,0.3) 68%, transparent 92%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/80 via-transparent via-[38%] to-transparent sm:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black from-[20%] via-black/55 via-[42%] to-transparent sm:h-[40%] sm:from-black/70 sm:from-[12%] sm:via-black/20 sm:via-[46%]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[18%] bg-gradient-to-b from-black via-black/45 to-transparent sm:h-[20%] sm:from-black/75 sm:via-black/25"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_10px_rgba(0,0,0,0.22)] sm:shadow-none"
          aria-hidden
        />
        </Rise>
        <div className="absolute inset-[20px] flex flex-col justify-end pb-[calc(84px+env(safe-area-inset-bottom))] text-center sm:relative sm:inset-auto sm:mx-auto sm:h-full sm:max-w-7xl sm:justify-center sm:px-8 sm:pb-8 sm:pt-[calc(6.5rem+env(safe-area-inset-top))] sm:text-left">
          <Rise delay={940} duration={600}>
          <p className="hero-place whitespace-nowrap text-[11.5px] leading-none text-surface/75 sm:text-[13.5px]">
            Barber Omer
            <span
              className="hero-sep mx-[0.45em] inline-block rounded-full bg-[#e05858]"
              aria-hidden
            />
            Warwickshire
            <span
              className="hero-sep mx-[0.45em] inline-block rounded-full bg-[#e05858]"
              aria-hidden
            />
            {business.established}
          </p>
          </Rise>
          <h1 className="mt-3 font-heading text-[40px] font-medium leading-[1.05] tracking-tight text-surface sm:mt-4 lg:text-[50px]">
            <Rise as="span" delay={760} duration={600} className="block">
              Turkish Barber
            </Rise>
            <Rise as="span" delay={580} duration={600} className="block text-[#e05858]">
              Kenilworth
            </Rise>
          </h1>
          <Rise delay={400} duration={600}>
          <p className="mt-4 max-w-md text-base leading-7 text-surface/80 sm:mt-5 sm:text-lg sm:leading-8">
            Precision haircuts, skin fades and hot-towel grooming at 40 Common
            Lane, Kenilworth.
          </p>
          </Rise>
          <Rise delay={220} duration={600}>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-surface/80 sm:mt-5 sm:justify-start">
            <span className="tracking-[0.14em] text-[#e4c15a]" aria-hidden>
              ★★★★★
            </span>
            <span className="font-semibold text-surface">{business.rating}</span>
            <span>from 120+ Google reviews</span>
          </p>
          </Rise>
          <Rise delay={40} duration={600}>
          <div className="mt-4 hidden flex-col gap-3 sm:mt-5 sm:flex sm:flex-row">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-btn inline-flex min-h-12 items-center justify-center rounded-full bg-barber px-7 text-[12px] text-surface transition-colors duration-300 hover:bg-barber-deep"
            >
              <span className="hero-btn-label">Book online</span>
            </a>
            <a
              href="#services"
              className="hero-btn inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[12px] text-surface shadow-[inset_0_0_0_1px_rgba(248,243,234,0.35)] transition-colors duration-300 hover:bg-surface/10"
            >
              <span className="hero-btn-label">View the menu</span>
            </a>
          </div>
          </Rise>
        </div>
      </section>
      </div>

      <Rise>
      <section className="stats-strip text-ink" aria-label="At a glance">
        <ul className="stats-strip-grid mx-auto max-w-7xl">
          {stats.map(({ label, Icon, iconSrc, size }) => (
            <li key={label} className="stats-strip-item">
              <StatIcon Icon={Icon} iconSrc={iconSrc} size={size} />
              <p className="kicker mt-3 text-[11px] text-ink/70">
                {label}
              </p>
            </li>
          ))}
        </ul>
      </section>
      </Rise>

      <section id="craft" className="bg-cream text-ink">
        <div className="craft-split mx-auto max-w-[1180px] px-6 py-[72px] lg:py-[104px]">
          <Rise className="craft-copy craft-intro">
            <p className="kicker text-[11.5px] text-ink/70">
              The craft
            </p>
            <h2 className="display mt-4 text-ink">
              A proper cut,
              <br />
              not a rush.
            </h2>
            <span className="craft-rule" aria-hidden />
          </Rise>
          <Rise className="craft-media">
            <CraftCarousel />
          </Rise>
          <Rise className="craft-copy craft-rest">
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
              className="hero-btn inline-flex min-h-12 items-center justify-center rounded-full bg-barber px-7 text-[12px] text-surface transition-colors duration-300 hover:bg-barber-deep"
            >
              <span className="hero-btn-label">Book the Gold Package</span>
            </a>
          </Rise>
        </div>
      </section>

      <Rise>
      <ServicesList
        heading="Prices & Services"
        intro="Pick a service and book that time. The price on the menu is the price you pay."
      />
      </Rise>

      <Rise>
      <Reviews heading="Rated 4.9 in Kenilworth" />
      </Rise>

      <Rise>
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
              <span className="btn"><span className="hero-btn-label">About Omer</span></span>
            </span>
          </Link>
        </div>
      </section>
      </Rise>

      <section className="border-t border-[#e05858]/30 bg-cream text-ink">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-[72px] lg:grid-cols-2 lg:gap-16 lg:py-[104px]">
          <Rise>
            <p className="kicker text-[11.5px] text-ink/70">
              Kenilworth
            </p>
            <h2 className="display mt-3 text-ink">
              Visit the shop
            </h2>
            <ul className="mt-8 max-w-sm divide-y divide-ink/10">
              {displayHours.map((row) => (
                <li key={row.day} className="flex justify-between gap-6 py-2.5 text-sm">
                  <span>{row.day}</span>
                  <span className="tabular-nums text-ink/60">{row.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 max-w-sm">
              <NearbyAreas />
            </div>
          </Rise>
          <Rise className="flex flex-col">
            <p className="text-lg leading-8">
              {business.address.line1}
              <br />
              {business.address.city}, {business.address.postcode}
            </p>
            <a href={telHref()} className="mt-4 text-lg text-[#e05858]">
              {business.phoneDisplay}
            </a>
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="kicker mt-4 text-[12px] text-ink"
            >
              Get directions →
            </a>
            <div className="mt-8 min-h-[280px] flex-1 overflow-hidden rounded-[16px] border border-ink/10">
              <iframe
                title="Map to Barber Omer, 40 Common Lane, Kenilworth"
                src={business.mapEmbedUrl}
                className="h-full min-h-[280px] w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Rise>
        </div>
      </section>

    </div>
  );
}
