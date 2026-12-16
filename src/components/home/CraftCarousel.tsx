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

  const visible = [
    (index - 1 + slides.length) % slides.length,
    index,
    (index + 1) % slides.length,
  ];

  return (
    <div>
      <div
        className="craft-peek"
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
        <div className="craft-peek-row">
          {visible.map((slideIndex, place) => {
            const image = slides[slideIndex];
            const isCurrent = place === 1;
            return (
              <button
                key={`${place}-${image.src}`}
                type="button"
                aria-label={
                  isCurrent
                    ? `View ${image.alt} full screen`
                    : place === 0
                      ? `Previous photo, ${image.alt}`
                      : `Next photo, ${image.alt}`
                }
                className="craft-peek-slide cursor-pointer"
                onClick={() => {
                  if (swiped.current) {
                    swiped.current = false;
                    return;
                  }
                  if (isCurrent) {
                    setOpen(true);
                    return;
                  }
                  go(slideIndex);
                }}
              >
                <Image
                  src={image.src}
                  alt={isCurrent ? image.alt : ""}
                  fill
                  sizes="(min-width: 861px) 42vw, 45vw"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-center" role="tablist" aria-label="Cut photos">
        {slides.map((image, i) => (
          <button
            key={image.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Photo ${i + 1} of ${slides.length}`}
            onClick={() => go(i)}
            className="inline-flex h-11 w-8 items-center justify-center"
          >
            <span
              className={`block rounded-full transition-[width,background-color] duration-300 ${
                i === index ? "h-2 w-7 bg-[#e05858]" : "h-2 w-2 bg-ink/40"
              }`}
            />
          </button>
        ))}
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
