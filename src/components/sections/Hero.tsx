import Image from "next/image";
import { Cta } from "@/components/ui/Cta";
import { href, type Content, type Locale } from "@/content";

/** Hero: title lines rise once on load (~1s), the photo settles from 1.05; then nothing moves. */
export function Hero({ t, locale }: { t: Content; locale: Locale }) {
  return (
    <section id="inicio" data-nav="home" className="relative isolate overflow-hidden bg-gradient-to-b from-[#8fcdf2] to-[#b9e1f7]">
      {/* Phones/tablets: photo starts below the text so the circles stay clear of it */}
      <div className="absolute inset-x-0 bottom-0 top-[15rem] -z-10 overflow-hidden sm:top-[17rem] lg:top-0">
        <Image
          src="/images/hero.webp"
          alt={t.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="animate-settle object-cover object-bottom"
        />
      </div>
      <div className="container-page flex min-h-[36rem] flex-col items-center pt-10 text-center sm:min-h-[44rem] lg:min-h-[54rem] lg:pt-16">
        <h1 className="title-serif text-[2.1rem] sm:text-5xl lg:text-[4rem]">
          <span className="block overflow-hidden pb-1">
            <span className="block animate-rise">{t.hero.title}</span>
          </span>
          <span className="mt-1 block overflow-hidden text-[1.15rem] text-green-deep sm:text-3xl lg:text-[2.6rem]">
            <span className="mx-auto block max-w-4xl animate-rise [animation-delay:80ms]">{t.hero.subtitle}</span>
          </span>
        </h1>
        <div className="mt-6 animate-fade-up [animation-delay:400ms]">
          <Cta href={href(locale, "/contacto")}>{t.cta.primary}</Cta>
        </div>
      </div>
    </section>
  );
}
