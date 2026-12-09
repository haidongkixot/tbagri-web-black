import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { Cycle, Intro } from "@/components/sections/Intro";
import { Inputs, Machinery, Philosophy, ProductGroup, ServiceModel } from "@/components/sections/Offer";
import { Benefit, Digital, PostHarvest } from "@/components/sections/Process";
import { getContent, href, isLocale } from "@/content";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);
  const contact = href(locale, "/contacto");

  return (
    <>
      <Hero t={t} locale={locale} />
      <Intro t={t} />
      <Cycle t={t} contactHref={contact} />
      <Philosophy t={t} />
      <ServiceModel t={t} />
      <ProductGroup t={t} contactHref={contact} />
      <Inputs t={t} />
      <Machinery t={t} contactHref={contact} />
      <PostHarvest t={t} />
      <Digital t={t} />
      <Benefit t={t} contactHref={contact} />
    </>
  );
}
