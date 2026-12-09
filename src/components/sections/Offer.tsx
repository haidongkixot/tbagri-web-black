import Image from "next/image";
import { Carousel } from "@/components/ui/Carousel";
import { Cta } from "@/components/ui/Cta";
import { Stepper } from "@/components/ui/Stepper";
import type { Content } from "@/content";

const philosophyImages = ["/images/philosophy-training.webp", "/images/philosophy-guidance.webp", "/images/philosophy-followup.webp"];
const serviceIcons = ["inputs", "machinery", "postharvest", "digital", "assistance", "package"];
const machineryImages = ["/images/machinery-land.webp", "/images/machinery-sowing.webp", "/images/machinery-care.webp"];

export function Philosophy({ t }: { t: Content }) {
  const p = t.philosophy;
  return (
    <section data-nav="intro" className="bg-white py-12 lg:py-10">
      <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-[24rem_minmax(0,1fr)] lg:items-center lg:gap-12 lg:pl-[max(1.25rem,calc((100vw-1110px)/2))]">
        <div className="px-5 lg:px-0">
          <h2 className="title-sans text-2xl">{p.title}</h2>
          <p className="mt-4 max-w-sm leading-relaxed">{p.text}</p>
        </div>
        <Carousel label={p.title} prevLabel={p.prev} nextLabel={p.next} className="px-5 lg:px-0" trackClassName="gap-5 pr-5">
          {p.slides.map((s, i) => (
            <figure key={s.label} className="m-zoom relative aspect-[493/322] w-[82%] shrink-0 snap-start overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_0.25rem] sm:w-[22rem] lg:w-[25rem]">
              <Image src={philosophyImages[i]} alt={s.alt} fill sizes="400px" className="object-cover" />
              <figcaption className="absolute bottom-0 right-0 rounded-tl-xl bg-green px-5 py-2 text-lg font-semibold text-white">{s.label}</figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

export function ServiceModel({ t }: { t: Content }) {
  const s = t.service;
  return (
    <section data-nav="intro" className="relative overflow-hidden bg-gradient-to-b from-[#bfe3f7] to-[#e4f4fc]">
      <div className="container-page pt-12">
        <h2 className="title-sans text-2xl">{s.title}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {s.items.map((label, i) => (
            <li key={label} className="flex flex-col items-center gap-3 text-center text-navy lg:items-start lg:text-left">
              <Image src={`/images/icon-service-${serviceIcons[i]}.png`} alt="" width={110} height={110} className="size-16" />
              <span className="max-w-40 text-[1.05rem] leading-snug">{label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mt-6 aspect-[2500/666] min-h-56 w-full">
        <Image src="/images/service-products.webp" alt={s.imageAlt} fill sizes="100vw" className="object-cover object-center" />
      </div>
    </section>
  );
}

const leafHeading = (text: string) => <h2 className="title-serif text-3xl sm:text-4xl lg:text-[2.6rem]">{text}</h2>;

export function ProductGroup({ t, contactHref }: { t: Content; contactHref: string }) {
  const g = t.productGroup;
  const img = "/images/products-1.webp"; // TEMP: steps 2–6 reuse step 1 (docs/assets-todo.md)
  return (
    <section id="productos" data-nav="products" className="bg-green-pale py-14 lg:py-20">
      <div className="container-page">
        <Stepper
          steps={g.steps}
          images={g.steps.map(() => img)}
          imageAlts={g.steps.map((s) => s.title)}
          label={g.title}
          stepLabel={g.stepLabel}
          heading={leafHeading(g.title)}
          action={
            <div className="mt-6">
              <Cta href={contactHref}>{t.cta.primary}</Cta>
            </div>
          }
        />
      </div>
    </section>
  );
}

export function Inputs({ t }: { t: Content }) {
  const g = t.inputs;
  const img = "/images/inputs-1.webp"; // TEMP: steps 2–5 reuse step 1
  return (
    <section data-nav="products" className="bg-green-pale pb-14 lg:pb-20">
      <div className="container-page">
        <Stepper
          steps={g.steps}
          images={g.steps.map(() => img)}
          imageAlts={g.steps.map((s) => s.title)}
          label={g.title}
          stepLabel={t.productGroup.stepLabel}
          imageSide="right"
          heading={leafHeading(g.title)}
        />
      </div>
    </section>
  );
}

export function Machinery({ t, contactHref }: { t: Content; contactHref: string }) {
  const m = t.machinery;
  return (
    <section data-nav="products" className="relative overflow-hidden bg-green-pale pb-20">
      <Image src="/images/stalk-light.png" alt="" width={332} height={525} className="pointer-events-none absolute -left-4 bottom-0 hidden w-48 opacity-80 lg:block" />
      <div className="container-page relative">
        <h2 className="title-serif text-center text-3xl sm:text-4xl lg:text-5xl">{m.title}</h2>
        <div className="mx-auto mt-10 max-w-[980px]">
          <Carousel label={m.title} prevLabel={m.prev} nextLabel={m.next} controls="sides" trackClassName="gap-5 py-2">
            {m.cards.map((c, i) => (
              <article key={c.title} className="m-card m-zoom w-[85%] shrink-0 snap-start rounded-[2.5rem_2.5rem_0.5rem_2.5rem] bg-white p-2 sm:w-[calc(50%-0.7rem)] lg:w-[calc(33.333%-0.85rem)]">
                <div className="relative aspect-[492/346] overflow-hidden rounded-[2.25rem_2.25rem_0.25rem_2.25rem]">
                  <Image src={machineryImages[i]} alt="" fill sizes="320px" className="object-cover" />
                </div>
                <div className="px-4 pb-6 pt-5">
                  <h3 className="title-sans text-lg">{c.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{c.text}</p>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
        <div className="mt-8 flex justify-center">
          <Cta href={contactHref}>{t.cta.primary}</Cta>
        </div>
      </div>
    </section>
  );
}
