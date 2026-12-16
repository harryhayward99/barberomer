import { business } from "@/lib/config/business";
import { cn } from "@/lib/utils";

export function NearbyAreas({ align = "left" }: { align?: "left" | "center" }) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-xl text-center")}>
      <p className="kicker text-[11.5px] text-ink/70">Around Kenilworth</p>
      <p className="mt-3 text-sm leading-6 text-ink/70">
        The shop is on Common Lane in Kenilworth. People also come in from
        Leamington Spa, Warwick, Coventry and the villages nearby.
      </p>
      <ul
        className={cn(
          "mt-4 flex flex-wrap gap-2",
          align === "center" && "justify-center",
        )}
        aria-label="Places people visit from"
      >
        {business.nearbyAreas.map((name) => (
          <li
            key={name}
            className="rounded-full px-3 py-1.5 text-[12.5px] text-ink shadow-[inset_0_0_0_1px_rgba(28,24,21,0.16)]"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
