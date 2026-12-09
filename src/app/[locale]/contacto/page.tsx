import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { Mail, Phone, Pin } from "@/components/ui/icons";
import { getContent, isLocale } from "@/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/contacto">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getContent(locale);
  return { title: `${t.contactPage.title} | TBAgri`, description: t.contactPage.intro };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contacto">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);
  const f = t.footer;
  return (
    <>
      <PageHeader title={t.contactPage.title} intro={t.contactPage.intro} />
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <ContactForm t={t.contactPage} />
        <aside className="h-fit rounded-[2rem_2rem_0.5rem_2rem] bg-green-pale p-8">
          <h2 className="title-sans text-lg">{t.contactPage.infoTitle}</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3"><Pin className="mt-0.5 size-5 shrink-0 text-green-deep" />{f.address}</li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-green-deep" />
              <a href={`mailto:${f.email}`} className="m-link break-all">{f.email}</a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-green-deep" />
              <a href={`tel:${f.phone.replace(/\s/g, "")}`} className="m-link">{f.phone}</a>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
