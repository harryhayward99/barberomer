import Image from "next/image";
import { business } from "@/lib/config/business";
import { aboutImage } from "@/lib/config/images";
import { cn, pageStartPad, sectionPadBottom, sectionPadY } from "@/lib/utils";

const points = [
  {
    title: "The detail",
    text: "Fades, line-ups and beard work finished until they sit right. No rush through the chair.",
  },
  {
    title: "A straight price",
    text: "The menu is the menu. Sensible prices for Kenilworth, with the hot-towel work included where it says so.",
  },
  {
    title: "Seven days",
    text: "Open every day on Common Lane, so a cut can fit around work rather than the other way round.",
  },
];

export function About({ pageStart = false }: { pageStart?: boolean }) {
  const TitleTag = pageStart ? "h1" : "h2";

  return (
    <section
      id="about"
      className={cn(
        "bg-cream text-ink",
        pageStart ? `${pageStartPad} ${sectionPadBottom}` : sectionPadY,
      )}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="order-1 lg:col-start-2">
          <p className="kicker text-[11.5px] text-ink/70">
            Since {business.established}
          </p>
          <TitleTag className="display mt-3 text-ink">
            Your barber on Common Lane.
          </TitleTag>
          <div className="mt-6 max-w-lg space-y-4 text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
            <p>
              Omer has cut hair in Kenilworth since {business.established}. The
              work is traditional Turkish barbering: a precise cut, a clean
              fade, and a beard finished properly.
            </p>
            <p>
              People come back because he listens, takes the time, and keeps
              the price fair. Drinks are there if you are waiting.
            </p>
            <p>
              The chair is in Kenilworth. Clients also come across from
              Leamington Spa, Warwick, Coventry and the villages around CV8.
            </p>
          </div>
        </div>
        <div className="relative order-2 aspect-[4/5] overflow-hidden rounded-[16px] bg-ink lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <Image
            src="/images/omer-doorway.jpg"
            alt="Omer outside Barber Omer on Common Lane"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_20%]"
            priority={pageStart}
          />
        </div>
        <div className="order-3 lg:col-start-2">
          <ul className="space-y-5">
            {points.map((point) => (
              <li key={point.title}>
                <p className="header-wordmark text-[22px] text-ink">{point.title}</p>
                <p className="mt-2 text-sm leading-6 text-ink/70">{point.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative h-14 w-14 overflow-hidden rounded-md">
              <Image
                src={aboutImage.src}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
                style={{ objectPosition: "32% 30%" }}
              />
            </span>
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-btn inline-flex min-h-12 items-center justify-center rounded-full bg-barber px-6 text-[12px] text-surface transition-colors duration-300 hover:bg-barber-deep"
            >
              <span className="hero-btn-label">Book now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
