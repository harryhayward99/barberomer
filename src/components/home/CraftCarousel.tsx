"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { galleryImages } from "@/lib/config/images";

const slides = galleryImages.slice(0, 7);

export function CraftCarousel() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);
  const swiped = useRef(false);

  const go = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  const slide = slides[index];

  return (
    <div className="mx-auto w-full max-w-[340px] lg:max-w-none">
      <button
        type="button"
        aria-label={`View ${slide.alt} full screen`}
        className="relative aspect-[4/5] w-full cursor-zoom-in overflow-hidden"
        onClick={() => {
          if (swiped.current) {
            swiped.current = false;
            return;
          }
          setOpen(true);
        }}
        onTouchStart={(event) => setTouchX(event.changedTouches[0]?.clientX ?? null)}
        onTouchEnd={(event) => {
          if (touchX == null) return;
          const end = event.changedTouches[0]?.clientX ?? touchX;
          const delta = end - touchX;
          if (Math.abs(delta) > 40) {
            swiped.current = true;
            go(delta > 0 ? index - 1 : index + 1);
          }
          setTouchX(null);
        }}
      >
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="(min-width: 1024px) 420px, 340px"
          className="object-cover"
        />
        <span
          className="pointer-events-none absolute inset-2.5 border border-barber"
          style={{ borderColor: "#7d2c2c" }}
          aria-hidden
        />
      </button>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => go(index - 1)}
          className="inline-flex h-10 w-10 items-center justify-center border border-surface/35 text-lg text-surface"
        >
          ‹
        </button>
        <div className="flex gap-1.5" role="tablist" aria-label="Cut photos">
          {slides.map((image, i) => (
            <button
              key={image.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1} of ${slides.length}`}
              onClick={() => go(i)}
              className={`h-1.5 w-5 ${i === index ? "bg-barber" : "bg-surface/30"}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => go(index + 1)}
          className="inline-flex h-10 w-10 items-center justify-center border border-surface/35 text-lg text-surface"
        >
          ›
        </button>
      </div>
      {open ? (
        <ImageLightbox
          images={slides}
          index={index}
          onClose={() => setOpen(false)}
          onChange={setIndex}
        />
      ) : null}
    </div>
  );
}
