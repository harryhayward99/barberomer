"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Rise({
  as,
  children,
  className,
  delay = 0,
  duration,
  unveil = false,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  unveil?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as ?? "div";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }

    const reveal = () => el.classList.add("is-in");
    const inView = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    };

    if (inView()) {
      reveal();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("is-in");
        io.disconnect();
      },
      { threshold: 0.01, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("rise", unveil && "rise-unveil", className)}
      style={
        delay || duration
          ? {
              transitionDelay: delay ? `${delay}ms` : undefined,
              transitionDuration: duration ? `${duration}ms` : undefined,
            }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
