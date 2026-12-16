import Link from "next/link";
import { business } from "@/lib/config/business";

const footerNav: { href: string; label: string; external?: boolean }[] = [
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="hairline-muted border-t bg-[#1c1c1c] text-surface">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="header-wordmark text-[22px] text-surface">Barber Omer</p>
        </div>
        <nav className="kicker flex flex-wrap gap-x-5 gap-y-3 text-[12px] text-surface/75">
          {footerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors duration-300 hover:text-[#e05858]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={business.instagram}
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-300 hover:text-[#e05858]"
          >
            Instagram
          </a>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-6 py-5 text-sm text-surface/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Barber Omer</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="transition-colors duration-300 hover:text-[#e05858]">
              Privacy
            </Link>
            <Link href="/booking-policy" className="transition-colors duration-300 hover:text-[#e05858]">
              Booking policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
