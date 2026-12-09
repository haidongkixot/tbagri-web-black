import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/sections/PageHeader";
import { Inputs, Machinery, ProductGroup } from "@/components/sections/Offer";
import { PostHarvest } from "@/components/sections/Process";
import { getContent, href, isLocale } from "@/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/productos">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getContent(locale);
  return { title: `${t.productsPage.title} | TBAgri`, description: t.productsPage.intro };
}

export default async function ProductsPage({ params }: PageProps<"/[locale]/productos">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);
  const contact = href(locale, "/contacto");
  return (
    <>
      <PageHeader title={t.productsPage.title} intro={t.productsPage.intro} />
      <ProductGroup t={t} contactHref={contact} />
      <Inputs t={t} />
      <Machinery t={t} contactHref={contact} />
      <PostHarvest t={t} />
    </>
  );
}
