"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { business, telHref } from "@/lib/config/business";
import { cn } from "@/lib/utils";

export function BookWidget() {
  const pathname = usePathname();
  const [overHero, setOverHero] = useState(pathname === "/");

  useEffect(() => {
    if (pathname !== "/") {
      setOverHero(false);
      return;
    }

    const hero = document.querySelector(".hero-frame");
    if (!hero) {
      setOverHero(false);
      return;
    }

    const update = () => {
      const barTop = window.innerHeight - 82;
      setOverHero(hero.getBoundingClientRect().bottom > barTop);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <>
      {/* Mobile: sticky Book + Call bar — clear over the hero, ink once it has scrolled away */}
      <div
        className="book-chrome pointer-events-none fixed inset-x-0 bottom-0 z-50 sm:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div
          className={cn(
            "pointer-events-auto border-t transition-colors duration-300",
            overHero ? "bg-transparent px-[34px] pt-2.5 pb-[34px]" : "bg-cream px-3 py-2.5",
          )}
          style={{
            borderColor: overHero ? "transparent" : "rgba(224, 88, 88, 0.45)",
          }}
        >
          <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-barber px-4 text-[13px] text-surface transition-colors hover:bg-barber-deep"
            >
              <CalendarIcon className="h-4 w-4 shrink-0" />
              <span className="hero-btn-label">Book</span>
            </a>
            <a
              href={telHref()}
              className={cn(
                "hero-btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-transparent px-4 text-[13px] transition-colors",
                overHero
                  ? "text-surface shadow-[inset_0_0_0_1px_rgba(248,243,234,0.35)] hover:bg-surface/10"
                  : "text-ink shadow-[inset_0_0_0_1px_rgba(28,24,21,0.28)] hover:bg-ink/5",
              )}
            >
              <PhoneIcon className="h-4 w-4 shrink-0" />
              <span className="hero-btn-label">Call</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop: floating book button */}
      <div className="book-chrome pointer-events-none fixed bottom-5 right-5 z-30 hidden sm:bottom-8 sm:right-8 sm:block">
        <div className="relative">
          <span className="book-widget-glow" aria-hidden />
          <a
            href={business.bookingUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Book an appointment"
            className="pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full border border-barber bg-barber text-surface shadow-[0_4px_10px_rgba(28,24,21,0.14),0_10px_22px_rgba(28,24,21,0.2)] transition-colors hover:bg-barber-deep hover:border-barber-deep"
          >
            <CalendarIcon className="h-6 w-6" />
          </a>
        </div>
      </div>
    </>
  );
}

function PhoneIcon({ className = "h-3.5 w-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8.2 3.8h2.1l1 2.8-1.7 1a12.4 12.4 0 0 0 5.8 5.8l1-1.7 2.8 1v2.1c0 .8-.6 1.5-1.4 1.6A15.4 15.4 0 0 1 4.6 6.6c.1-.8.8-1.4 1.6-1.4h2Z" />
    </svg>
  );
}

function CalendarIcon({ className = "h-4 w-4 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="0" />
      <path d="M3.5 9.5h17" />
      <path d="M8 3.5v3" />
      <path d="M16 3.5v3" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 17.5h.01" />
      <path d="M12 17.5h.01" />
    </svg>
  );
}
