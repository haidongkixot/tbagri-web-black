import type { Metadata } from "next";
import { Lora, Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { getContent, href, isLocale, locales } from "@/content";
import "../globals.css";

const lora = Lora({ variable: "--font-lora", subsets: ["latin"], weight: ["700"] });
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getContent(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { languages: { es: "/es", en: "/en" } },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);

  return (
    <html lang={locale} className={`${lora.variable} ${montserrat.variable}`}>
      <body className="flex min-h-dvh flex-col bg-white">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {t.nav.skip}
        </a>
        <Header locale={locale} t={t} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} t={t} />
        <MobileCtaBar label={t.cta.primary} href={href(locale, "/contacto")} />
      </body>
    </html>
  );
}
