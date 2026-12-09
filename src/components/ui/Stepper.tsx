"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Step } from "@/content";

/**
 * Numbered stepper (tabs pattern): leaf-shaped number buttons switch the image and
 * text. Images cross-fade in a fixed-height frame; arrows/Home/End move between steps.
 */
export function Stepper({
  steps,
  images,
  imageAlts,
  label,
  stepLabel,
  imageSide = "left",
  heading,
  action,
}: {
  steps: Step[];
  images: string[];
  imageAlts: string[];
  label: string;
  stepLabel: string;
  imageSide?: "left" | "right";
  heading: ReactNode;
  action?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const n = (i + steps.length) % steps.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: steps.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key]);
    }
  };

  const picture = (
    <div className={`relative aspect-[885/822] w-full overflow-hidden bg-white ${imageSide === "left" ? "leaf-tr" : "leaf-tl"}`}>
      {images.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt={imageAlts[i] ?? ""}
          fill
          sizes="(min-width: 1024px) 540px, 100vw"
          className={`object-cover transition-opacity duration-(--m-panel) ease-(--ease-ui) ${i === active ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== active}
        />
      ))}
    </div>
  );

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={imageSide === "right" ? "lg:order-2" : ""}>{picture}</div>
      <div>
        {heading}
        {action}
        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
          className="mt-8 min-h-44"
          key={active}
        >
          <h3 className="title-sans animate-fade text-xl">{steps[active].title}</h3>
          <p className="animate-fade mt-4 max-w-md leading-relaxed">{steps[active].text}</p>
        </div>
        <div role="tablist" aria-label={label} className="mt-8 flex flex-wrap gap-3" onKeyDown={onKey}>
          {steps.map((s, i) => (
            <button
              key={i}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              aria-label={`${stepLabel} ${i + 1}: ${s.title}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="grid h-11 w-9 place-items-center rounded-[60%_10%_60%_10%] border-[1.5px] border-green text-sm font-semibold text-green transition-colors duration-(--m-out) hover:bg-green/15 aria-selected:bg-green aria-selected:text-white"
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
