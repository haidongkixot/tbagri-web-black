import Image from "next/image";
import { Accordion } from "@/components/ui/Accordion";
import { Cta } from "@/components/ui/Cta";
import { SolutionTabs } from "@/components/ui/SolutionTabs";
import type { Content } from "@/content";

function DashArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 16" className={`h-4 w-full text-green ${className}`} aria-hidden focusable={false}>
      <path d="M2 8h84" stroke="currentColor" strokeWidth="3" strokeDasharray="9 6" />
      <path d="M86 2l10 6-10 6z" fill="currentColor" />
    </svg>
  );
}

/** Post-harvest: 8-step U-shaped flow (row 1 left→right, row 2 right→left), then tabs. */
export function PostHarvest({ t }: { t: Content }) {
  const p = t.postHarvest;
  // Desktop placement for the U-shape (row 2 runs right to left)
  const place = [
    "lg:col-start-1 lg:row-start-1",
    "lg:col-start-2 lg:row-start-1",
    "lg:col-start-3 lg:row-start-1",
    "lg:col-start-4 lg:row-start-1",
    "lg:col-start-4 lg:row-start-2",
    "lg:col-start-3 lg:row-start-2",
    "lg:col-start-2 lg:row-start-2",
    "lg:col-start-1 lg:row-start-2",
  ];
  const step = (i: number) => (
    <li key={i} className={`relative flex flex-col items-center gap-3 text-center ${place[i]}`}>
      <div className="relative h-28 w-full sm:h-32">
        <Image src={`/images/flow-${i + 1}.webp`} alt="" fill sizes="200px" className="object-contain" />
      </div>
      <span className="text-[1.05rem] leading-snug text-navy">
        {i + 1}. {p.flow[i]}
      </span>
      {i < 3 && <DashArrow className="absolute -right-[4.5rem] top-[8.6rem] hidden !w-16 lg:block" />}
      {i > 3 && i < 7 && <DashArrow className="absolute -left-[4.5rem] top-[8.6rem] hidden !w-16 rotate-180 lg:block" />}
      {i === 3 && (
        <svg viewBox="0 0 16 60" className="absolute -right-6 top-[8.2rem] hidden h-[11rem] w-4 text-green lg:block" preserveAspectRatio="none" aria-hidden focusable={false}>
          <path d="M8 0v50" stroke="currentColor" strokeWidth="3" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
          <path d="M2 50l6 10 6-10z" fill="currentColor" />
        </svg>
      )}
    </li>
  );
  return (
    <section data-nav="products" className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#dff1fb]">
      <div className="-mt-px h-16 rounded-tl-[6rem] bg-white" aria-hidden />
      <div className="container-page">
        <h2 className="title-serif mx-auto max-w-3xl text-center text-3xl sm:text-4xl lg:text-5xl">{p.title}</h2>

        {/*
          One list of 8 steps. Phones/tablets: numbered grid. Desktop: U-shape —
          steps 1–4 left→right, then 5–8 right→left — with dashed arrows between.
        */}
        <ol className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 lg:mt-16 lg:gap-x-20 lg:gap-y-14">
          {p.flow.map((_, i) => step(i))}
        </ol>

        <div className="py-16 lg:py-24">
          <SolutionTabs tabs={p.tabs} label={p.title} />
        </div>
      </div>
      <div className="relative h-40 sm:h-56 lg:h-72">
        <Image src="/images/post-harvester.webp" alt="" fill sizes="100vw" className="object-cover object-right" />
      </div>
    </section>
  );
}

export function Digital({ t }: { t: Content }) {
  const d = t.digital;
  const icons = ["/images/icon-digital-water.png", "/images/icon-digital-log.png"];
  return (
    <section data-nav="products" className="bg-[#7cc94f] bg-[radial-gradient(ellipse_at_top_left,#9bd86a_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,#6ec043_0%,transparent_60%)] py-16 lg:py-20">
      <div className="container-page">
        <h2 className="title-serif mx-auto max-w-4xl text-center text-3xl sm:text-4xl lg:text-[2.6rem]">{d.title}</h2>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h3 className="title-sans text-xl">{d.subtitle}</h3>
            <p className="mt-3 max-w-xl text-ink">{d.text}</p>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
              {d.cards.map((c, i) => (
                <li key={c.title} className="m-card relative rounded-2xl bg-mint p-6 pt-12">
                  <Image src={icons[i % 2]} alt="" width={109} height={109} className="absolute -top-8 left-5 size-16" />
                  <h4 className="title-sans text-lg">{c.title}</h4>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[985/1180] overflow-hidden rounded-[3rem_0.5rem_3rem_0.5rem] lg:-mr-[max(1.25rem,calc((100vw-1150px)/2))] lg:rounded-r-none">
            <Image src="/images/digital-farmer.webp" alt={d.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Benefit({ t, contactHref }: { t: Content; contactHref: string }) {
  const b = t.benefit;
  return (
    <section data-nav="contact" className="relative isolate overflow-hidden">
      <Image src="/images/benefit-sky.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-right" />
      <div className="grid lg:grid-cols-[minmax(0,56%)_1fr]">
        <div className="rounded-tr-[3rem] bg-white/80 py-16 backdrop-blur-md lg:rounded-br-[3rem] lg:py-20 lg:pl-[max(1.25rem,calc((100vw-1110px)/2))] lg:pr-16">
          <div className="px-5 lg:px-0">
            <h2 className="title-serif text-3xl sm:text-4xl lg:text-[2.6rem]">{b.title}</h2>
            <div className="mt-8 max-w-lg">
              <Accordion items={b.items} />
            </div>
            <h2 className="title-serif mt-16 text-3xl sm:text-4xl lg:text-[2.6rem]">{b.inviteTitle}</h2>
            <p className="mt-4 max-w-lg leading-relaxed">{b.inviteText}</p>
            <div className="mt-7">
              <Cta href={contactHref}>{t.cta.primary}</Cta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
