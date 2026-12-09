import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/sections/PageHeader";
import { Cta } from "@/components/ui/Cta";
import { ArrowRight, Clock, Phone, Pin } from "@/components/ui/icons";
import { getContent, href, isLocale } from "@/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/tiendas">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getContent(locale);
  return { title: `${t.storesPage.title} | TBAgri`, description: t.storesPage.intro };
}

export default async function StoresPage({ params }: PageProps<"/[locale]/tiendas">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);
  const s = t.storesPage;
  return (
    <>
      <PageHeader title={s.title} intro={s.intro} />
      <div className="container-page py-14 lg:py-20">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {s.stores.map((store) => (
            <li key={store.name} className="m-card rounded-[2rem_2rem_0.5rem_2rem] border border-green/30 bg-white p-7">
              <h2 className="title-sans text-lg">{store.name}</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                <li className="flex gap-3"><Pin className="mt-0.5 size-5 shrink-0 text-green" />{store.address}</li>
                <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-green" />{store.hours}</li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-green" />
                  <a href={`tel:${store.phone.replace(/\s/g, "")}`} className="m-link">{store.phone}</a>
                </li>
              </ul>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`}
                className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-navy hover:text-green-deep"
              >
                {s.directions} <ArrowRight className="size-4" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-navy">{s.pending}</p>
        <div className="mt-8">
          <Cta href={href(locale, "/contacto")}>{t.cta.primary}</Cta>
        </div>
      </div>
    </>
  );
}
