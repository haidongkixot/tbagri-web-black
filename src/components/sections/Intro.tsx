import Image from "next/image";
import type { Content } from "@/content";
import { CycleWheel } from "./CycleWheel";
import { Cta } from "@/components/ui/Cta";

const audienceImages = [
  ["/images/audience-farmers.webp", "/images/icon-audience-farmers.png"],
  ["/images/audience-authorities.webp", "/images/icon-audience-authorities.png"],
  ["/images/audience-companies.webp", "/images/icon-audience-companies.png"],
];

/** Decorative rosette behind the intro lead ("hình bông hoa" layer in the design). */
function Rosette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden focusable={false}>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="100" cy="100" rx="30" ry="88" transform={`rotate(${i * 22.5} 100 100)`} fill="none" stroke="#c9ced6" strokeWidth="1.2" />
      ))}
    </svg>
  );
}

export function Intro({ t }: { t: Content }) {
  const i = t.intro;
  return (
    <section id="intro" data-nav="intro" className="relative bg-gradient-to-b from-[#f2d77b] via-[#f6e7a8] to-white pb-0">
      <div className="container-page relative">
        <div className="relative -mt-8 rounded-t-[2rem] bg-white px-5 pb-10 pt-10 sm:px-10 lg:-mt-24 lg:px-14">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="relative grid min-h-44 place-items-center">
              <Rosette className="absolute size-48 sm:size-56" />
              <p className="relative text-center text-2xl font-medium leading-snug text-navy">{i.lead}</p>
            </div>
            <div className="space-y-5 text-navy">
              {i.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed">{p}</p>
              ))}
            </div>
          </div>

          <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {i.audiences.map((a, idx) => (
              <li key={a.label} className="m-card m-zoom relative pt-6">
                <div className="absolute left-0 top-0 z-10 flex items-center">
                  <Image src={audienceImages[idx][1]} alt="" width={88} height={88} className="relative z-10 size-14" />
                  <span className="-ml-4 rounded-r-full bg-navy py-2 pl-7 pr-6 text-[0.95rem] font-medium leading-tight text-white">{a.label}</span>
                </div>
                <div className="relative ml-4 aspect-[484/305] overflow-hidden rounded-tr-[2.5rem] bg-sky">
                  <Image src={audienceImages[idx][0]} alt={a.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-4 bg-sage px-6 py-8 text-center sm:flex-row sm:justify-center sm:text-left">
          <Image src="/images/solo-socio-mark.png" alt="" width={64} height={164} className="h-20 w-auto" />
          <div>
            <h2 className="text-xl font-semibold uppercase text-navy sm:text-2xl">{i.band.title}</h2>
            <p className="mt-1 max-w-xl text-navy">{i.band.text}</p>
          </div>
        </div>
      </div>
      <div className="-mt-10 h-14 bg-green" aria-hidden />
    </section>
  );
}

export function Cycle({ t, contactHref }: { t: Content; contactHref: string }) {
  const c = t.cycle;
  return (
    <section data-nav="intro" className="bg-gradient-to-b from-[#d7f0fd] via-sky to-[#e8f6fd] py-16 lg:py-20">
      <div className="container-page">
        <h2 className="title-serif text-center text-3xl sm:text-4xl lg:text-5xl">{t.cycle.title}</h2>
        <div className="mt-10 hidden md:block">
          <CycleWheel t={c} />
        </div>
        {/* Phones: the wheel becomes a 2-column grid with the same icons and labels */}
        <div className="mt-8 md:hidden">
          <p className="text-center text-lg font-semibold uppercase text-navy">{c.centerTitle}</p>
          <p className="mt-1 text-center">{c.centerText}</p>
          <ol className="mt-6 grid grid-cols-2 gap-3">
            {c.steps.map((s, idx) => (
              <li key={s} className="flex flex-col items-center gap-2 rounded-2xl bg-[#d6eec5] px-2 py-4 text-center text-sm text-navy">
                <Image src={`/images/cycle-${String(idx + 1).padStart(2, "0")}.png`} alt="" width={48} height={44} className="h-11 w-auto" />
                {idx + 1}. {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8 flex justify-center md:justify-end">
          <Cta href={contactHref} variant="secondary">{t.cta.secondary}</Cta>
        </div>
      </div>
    </section>
  );
}
