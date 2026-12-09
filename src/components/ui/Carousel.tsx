"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

/**
 * Scroll-snap carousel. Moves only when the person clicks, swipes or uses the arrow
 * keys; it never advances on its own.
 */
export function Carousel({
  children,
  label,
  prevLabel,
  nextLabel,
  className = "",
  trackClassName = "",
  controls = "below",
}: {
  children: ReactNode;
  label: string;
  prevLabel: string;
  nextLabel: string;
  className?: string;
  trackClassName?: string;
  /** "below": round buttons after the track; "sides": chevrons either side (desktop) */
  controls?: "below" | "sides";
}) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>(":scope > *");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * ((item?.offsetWidth ?? el.clientWidth) + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "grid size-11 place-items-center rounded-full text-green transition-[transform,background-color,opacity] duration-(--m-out) ease-(--ease-ui) hover:bg-green/10 disabled:opacity-35 disabled:hover:bg-transparent";
  const prev = (
    <button type="button" className={`${btn} border-2 border-green [&:not(:disabled):hover>svg]:-translate-x-[3px]`} aria-label={prevLabel} onClick={() => step(-1)} disabled={atStart}>
      <ChevronLeft className="size-5 transition-transform duration-(--m-in)" />
    </button>
  );
  const next = (
    <button type="button" className={`${btn} border-2 border-green [&:not(:disabled):hover>svg]:translate-x-[3px]`} aria-label={nextLabel} onClick={() => step(1)} disabled={atEnd}>
      <ChevronRight className="size-5 transition-transform duration-(--m-in)" />
    </button>
  );

  return (
    <div className={className} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className={controls === "sides" ? "relative" : ""}>
        <div
          ref={track}
          onScroll={update}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          }}
          className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth motion-reduce:scroll-auto ${trackClassName}`}
        >
          {children}
        </div>
        {controls === "sides" && (
          <>
            <div className="absolute -left-14 top-1/2 hidden -translate-y-1/2 xl:block [&>button]:border-0 [&>button]:text-navy">{prev}</div>
            <div className="absolute -right-14 top-1/2 hidden -translate-y-1/2 xl:block [&>button]:border-0 [&>button]:text-navy">{next}</div>
          </>
        )}
      </div>
      <div className={`mt-6 flex gap-3 ${controls === "sides" ? "justify-center xl:hidden" : ""}`}>
        {prev}
        {next}
      </div>
    </div>
  );
}
