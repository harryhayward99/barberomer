"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business, telHref } from "@/lib/config/business";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const previousBody = document.body.style.overflow;
    const previousHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousHtml;
    };
  }, [open]);

  const transparent = isHome && !scrolled && !open;

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] pt-[env(safe-area-inset-top)] text-surface transition-colors duration-300 xl:border-b-0",
        transparent
          ? "border-b-0 bg-transparent"
          : "hairline-muted border-b bg-ink",
      )}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transform: "translateZ(0)",
        WebkitTransform: "translateZ(0)",
      }}
    >
      <div className="relative z-[101] mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:h-[4.75rem] sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden sm:h-[3.5rem] sm:w-[3.5rem]">
            <Image
              src="/images/logo-header-white.png"
              alt="Barber Omer Kenilworth"
              width={56}
              height={56}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="font-heading text-[16px] uppercase leading-none tracking-[0.04em] text-surface sm:text-[18px]">
              Barber Omer
            </span>
            <span className="text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-surface/55 sm:text-[11px]">
              Kenilworth
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex xl:gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-[12px] font-medium uppercase tracking-[0.16em] text-surface/65 transition-colors hover:text-surface",
                pathname === item.href && "text-surface",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={business.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden min-[370px]:inline-flex h-10 items-center justify-center bg-barber px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-surface transition-colors hover:bg-barber-deep sm:h-11 sm:px-5 sm:text-[12px]"
          >
            Book
          </a>
          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center bg-transparent text-surface shadow-[inset_0_0_0_1px_rgba(248,243,234,0.35)] transition-colors duration-300 sm:h-11 sm:w-11 xl:hidden",
              open && "bg-surface text-ink shadow-[inset_0_0_0_1px_rgba(248,243,234,0.55)]",
            )}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 overflow-visible"
              fill="none"
              aria-hidden
            >
              <g
                className={cn(
                  "origin-center transition-all duration-300 ease-out motion-reduce:transition-none",
                  open ? "scale-75 opacity-0" : "opacity-100",
                )}
              >
                <path
                  d="M4 7.5h16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
                <path
                  d="M4 12h11"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
                <path
                  d="M4 16.5h16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </g>
              <g
                className={cn(
                  "origin-center transition-all duration-300 ease-out motion-reduce:transition-none",
                  open ? "opacity-100" : "scale-75 opacity-0",
                )}
              >
                <path
                  d="M6.5 6.5l11 11M17.5 6.5l-11 11"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </g>
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-40 flex h-dvh w-full flex-col overflow-hidden overscroll-none bg-ink pt-[calc(4rem+env(safe-area-inset-top))] pb-[calc(4.25rem+env(safe-area-inset-bottom))] xl:hidden sm:pt-[calc(4.75rem+env(safe-area-inset-top))]"
        >
          <div className="flex h-full flex-col justify-between overflow-hidden px-6 pb-6 pt-6 sm:pt-8">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
                Menu
              </p>
              <nav className="mt-5 flex flex-col">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "border-b border-surface/15 py-3 font-heading text-[clamp(1.75rem,8vw,2rem)] font-medium leading-none tracking-tight",
                      pathname === item.href ? "text-surface" : "text-surface/70",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.34em] text-barber">
                Visit
              </p>
              <p className="mt-3 text-[15.5px] leading-7 text-surface/75">
                {business.address.line1}, {business.address.city}
              </p>
              <a
                href={telHref()}
                className="mt-1 inline-block text-[15.5px] leading-7 text-surface"
              >
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
    {/* Keeps page content below the fixed header on every route */}
    <div
      className={cn(
        "shrink-0",
        isHome
          ? "h-0"
          : "h-[calc(4rem+env(safe-area-inset-top))] sm:h-[calc(4.75rem+env(safe-area-inset-top))]",
      )}
      aria-hidden
    />
    </>
  );
}
