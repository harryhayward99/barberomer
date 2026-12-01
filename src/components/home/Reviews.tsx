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
        "bg-cream",
        pageStart ? `${pageStartPad} ${sectionPadBottom}` : sectionPadY,
      )}
    >
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
          <div className="flex w-full flex-col items-center sm:items-start">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
              Google
            </p>
            <TitleTag className="mt-3 max-w-xl font-heading text-[40px] font-medium leading-[1.05] tracking-tight lg:text-[50px]">
              {heading}
            </TitleTag>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted sm:justify-start">
              <span className="tracking-[0.14em] text-barber" aria-hidden>
                ★★★★★
              </span>
              <span className="font-semibold text-ink">{business.rating}</span>
              <span>from {business.googleReviewCount} Google reviews</span>
            </p>
          </div>
          <a
            href={business.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[12px] font-semibold uppercase tracking-[0.16em] text-barber"
          >
            Read on Google →
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {reviews.map((review) => (
            <figure key={review.name} className="border border-ink/10 bg-surface p-6 sm:p-7">
              <p className="tracking-[0.16em] text-barber" aria-label={`${review.stars} stars`}>
                {"★".repeat(review.stars)}
              </p>
              <blockquote className="mt-4 text-lg italic leading-8 text-ink">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-6 text-[12px] uppercase tracking-[0.16em] text-muted">
                {review.name}
                <span className="text-ink/30"> · </span>
                Google review
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
