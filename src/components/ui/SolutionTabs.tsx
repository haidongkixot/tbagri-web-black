"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Step } from "@/content";

/** Post-harvest tabs: photo + vertical tab list in a card, the active text beside it. */
export function SolutionTabs({ tabs, label }: { tabs: Step[]; label: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: active + 1, ArrowUp: active - 1, ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const n = (map[e.key] + tabs.length) % tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,360px)_1fr] md:gap-16">
      <div className="rounded-[2.5rem_2.5rem_0.5rem_2.5rem] bg-sage/95 p-3 pb-6 shadow-sm">
        <div className="relative aspect-[538/382] overflow-hidden rounded-[2rem_2rem_0.25rem_2rem]">
          <Image src="/images/post-drying.webp" alt="" fill sizes="360px" className="object-cover" />
        </div>
        <div role="tablist" aria-orientation="vertical" aria-label={label} onKeyDown={onKey} className="mt-4 px-5">
          {tabs.map((t, i) => (
            <button
              key={t.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-t-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-p`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="relative flex min-h-12 w-full items-center border-b border-navy/15 text-left text-[0.95rem] text-navy transition-colors duration-(--m-out) after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-navy after:transition-transform after:duration-(--m-slide) after:ease-(--ease-ui) hover:text-green-deep aria-selected:font-semibold aria-selected:after:scale-x-100"
            >
              {t.title}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t-${active}`} key={active} className="animate-fade min-h-40">
        <h3 className="title-sans text-xl">{tabs[active].title}</h3>
        <p className="mt-4 max-w-sm leading-relaxed">{tabs[active].text}</p>
      </div>
    </div>
  );
}
