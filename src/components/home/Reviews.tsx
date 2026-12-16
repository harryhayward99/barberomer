import { business } from "@/lib/config/business";
import { reviews } from "@/lib/config/reviews";
import { cn, pageStartPad, sectionPadBottom, sectionPadY } from "@/lib/utils";

export function Reviews({
  pageStart = false,
  heading = "Rated 4.9 in Kenilworth",
}: {
  pageStart?: boolean;
  heading?: string;
}) {
  const TitleTag = pageStart ? "h1" : "h2";

  return (
    <section
      id="reviews"
      className={cn(
        "bg-[#1c1c1c] text-surface",
        pageStart ? `${pageStartPad} ${sectionPadBottom}` : sectionPadY,
      )}
    >
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
          <div className="flex w-full flex-col items-center sm:items-start">
            <p className="kicker text-[11.5px] text-surface/70">
              Google
            </p>
            <TitleTag className="display mt-3 max-w-xl text-surface">
              {heading}
            </TitleTag>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-surface/70 sm:justify-start">
              <span className="tracking-[0.14em] text-[#e4c15a]" aria-hidden>
                ★★★★★
              </span>
              <span className="font-semibold text-surface">{business.rating}</span>
              <span>from {business.googleReviewCount} Google reviews</span>
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 sm:items-end">
            <a
              href={business.googleWriteReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-btn inline-flex min-h-12 items-center justify-center rounded-full bg-barber px-7 text-[12px] text-surface transition-colors duration-300 hover:bg-barber-deep"
            >
              <span className="hero-btn-label">Leave a review</span>
            </a>
            <a
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="kicker text-[12px] text-[#e05858]"
            >
              Read on Google →
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {reviews.map((review) => (
            <figure key={review.name} className="rounded-[16px] border border-white/10 bg-[#111111] p-6 sm:p-7">
              <p className="tracking-[0.16em] text-[#e4c15a]" aria-label={`${review.stars} stars`}>
                {"★".repeat(review.stars)}
              </p>
              <blockquote className="mt-4 font-[family-name:var(--font-cormorant)] text-[22px] font-semibold leading-8 text-surface">
                “{review.text}”
              </blockquote>
              <figcaption className="kicker mt-6 text-[12px] text-surface/55">
                {review.name}
                <span className="text-surface/30"> · </span>
                Google review
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
