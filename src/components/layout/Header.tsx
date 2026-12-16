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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousHtml;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const transparent = isHome && !scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] text-surface transition-[padding] duration-500 ease-out motion-reduce:transition-none",
          transparent ? "pt-[15px] sm:pt-0" : "pt-0",
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 transition-[background-color,box-shadow] duration-500 ease-out motion-reduce:transition-none",
            transparent
              ? "bg-transparent shadow-none"
              : "bg-[#1c1c1c]/95 shadow-[0_1px_0_rgba(248,243,234,0.08)] backdrop-blur-md",
          )}
          aria-hidden
        />
        <div className="relative z-[102] mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-[25px] sm:h-[4.75rem] sm:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
              <Image
                src="/images/logo-header-white.png"
                alt=""
                width={56}
                height={56}
                className="h-full w-full object-contain"
                priority
              />
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="header-wordmark truncate text-[16px] text-surface sm:text-[18px]">
                Barber Omer
              </span>
              <span className="kicker text-[10px] leading-none text-surface/55 sm:text-[11px]">
                Kenilworth
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 xl:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "kicker text-[12px] transition-colors duration-300",
                    active ? "text-[#e05858]" : "text-surface/65 hover:text-surface",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-btn inline-flex h-10 items-center justify-center rounded-full bg-barber px-3.5 text-[11px] text-surface transition-colors duration-300 hover:bg-barber-deep sm:h-11 sm:px-5 sm:text-[12px]"
            >
              <span className="hero-btn-label">Book</span>
            </a>
            <button
              type="button"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full text-surface shadow-[inset_0_0_0_1px_rgba(248,243,234,0.35)] transition-colors duration-300 hover:bg-surface/10 sm:h-11 sm:w-11 xl:hidden",
                open && "bg-surface text-ink shadow-none",
              )}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible" fill="none" aria-hidden>
                <g
                  className={cn(
                    "origin-center transition-all duration-300 ease-out motion-reduce:transition-none",
                    open ? "scale-75 opacity-0" : "opacity-100",
                  )}
                >
                  <path d="M4 7.5h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                  <path d="M4 12h11" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                  <path d="M4 16.5h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </g>
                <g
                  className={cn(
                    "origin-center transition-all duration-300 ease-out motion-reduce:transition-none",
                    open ? "opacity-100" : "scale-75 opacity-0",
                  )}
                >
                  <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </g>
              </svg>
            </button>
          </div>
        </div>

        <div
          className={cn(
            "fixed inset-0 z-[101] flex flex-col bg-[#1c1c1c] transition-opacity duration-500 ease-out motion-reduce:transition-none xl:hidden",
            open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
          )}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="mx-auto flex h-full w-full max-w-[1180px] flex-col justify-between px-[25px] pt-[calc(5.5rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-8">
            <nav className="flex flex-col">
              {nav.map((item, index) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    style={{ transitionDelay: open ? `${60 + index * 45}ms` : "0ms" }}
                    className={cn(
                      "header-wordmark border-b border-white/10 py-3 text-[30px] transition-[opacity,transform,color] duration-500 ease-out motion-reduce:transition-none sm:text-[36px]",
                      open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                      active ? "text-[#e05858]" : "text-surface hover:text-[#e05858]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div
              className={cn(
                "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
                open ? "translate-y-0 opacity-100 delay-200" : "translate-y-3 opacity-0",
              )}
            >
              <p className="kicker text-[11px] text-[#e05858]">Visit</p>
              <p className="mt-3 text-[15px] leading-6 text-surface/75">
                {business.address.line1}, {business.address.city}
              </p>
              <a href={telHref()} className="mt-1 inline-block text-[15px] text-surface transition-colors duration-300 hover:text-[#e05858]">
                {business.phoneDisplay}
              </a>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={business.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="hero-btn inline-flex h-11 items-center justify-center rounded-full bg-barber text-[12px] text-surface transition-colors duration-300 hover:bg-barber-deep"
                >
                  <span className="hero-btn-label">Book</span>
                </a>
                <a
                  href={telHref()}
                  tabIndex={open ? 0 : -1}
                  className="hero-btn inline-flex h-11 items-center justify-center rounded-full text-[12px] text-surface shadow-[inset_0_0_0_1px_rgba(248,243,234,0.35)] transition-colors duration-300 hover:bg-surface/10"
                >
                  <span className="hero-btn-label">Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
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
