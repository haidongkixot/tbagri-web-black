"use client";

import { useId, useState } from "react";
import type { Step } from "@/content";
import { ChevronDown } from "./icons";

/** Accordion: opens and closes at once (no height animation); content fades in. */
export function Accordion({ items, defaultOpen = 0 }: { items: Step[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();
  return (
    <div>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b-2 border-line/70">
            <h3>
              <button
                type="button"
                id={`${id}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold uppercase text-navy"
              >
                {it.title}
                <ChevronDown className={`size-5 shrink-0 text-green transition-transform duration-(--m-panel) ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={`${id}-p-${i}`} role="region" aria-labelledby={`${id}-h-${i}`} hidden={!isOpen} className="animate-fade pb-6">
              <p className="max-w-lg leading-relaxed">{it.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
