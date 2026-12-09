"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Close, FlagES, FlagUS, Menu } from "@/components/ui/icons";
import { href, type Content, type Locale } from "@/content";

type NavKey = "home" | "intro" | "products" | "stores" | "contact";

/** Section of the landing page currently crossing the middle of the viewport. */
function useActiveSection(enabled: boolean): NavKey | null {
  const [active, setActive] = useState<NavKey | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.getAttribute("data-nav") as NavKey);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

export function Header({ locale, t }: { locale: Locale; t: Content }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === `/${locale}`;
  const spy = useActiveSection(isHome);

  const items: { key: NavKey; label: string; to: string }[] = [
    { key: "home", label: t.nav.home, to: href(locale) },
    { key: "intro", label: t.nav.intro, to: `${href(locale)}#intro` },
    { key: "products", label: t.nav.products, to: href(locale, "/productos") },
    { key: "stores", label: t.nav.stores, to: href(locale, "/tiendas") },
    { key: "contact", label: t.nav.contact, to: href(locale, "/contacto") },
  ];

  const current = (key: NavKey) => {
    if (isHome) return (spy ?? "home") === key;
    const page = { products: "/productos", stores: "/tiendas", contact: "/contacto" } as const;
    return key in page && pathname.startsWith(href(locale, page[key as keyof typeof page]));
  };

  const other: Locale = locale === "es" ? "en" : "es";
  const switchHref = pathname.replace(/^\/(es|en)/, `/${other}`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href={href(locale)} className="shrink-0" aria-label="TBAgri">
          <Image src="/images/logo.png" alt="TBAgri" width={230} height={93} priority className="h-11 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem] text-navy">
            {items.map((it) => (
              <li key={it.key}>
                <Link
                  href={it.to}
                  aria-current={current(it.key) ? "page" : undefined}
                  className="relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-green after:transition-transform after:duration-(--m-slide) after:ease-(--ease-ui) hover:after:scale-x-100 aria-[current=page]:font-semibold aria-[current=page]:after:scale-x-100"
                >
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href={switchHref} hrefLang={other} aria-label={t.nav.switchTo} title={t.nav.switchTo} className="grid size-11 place-items-center rounded-md hover:bg-sky">
            {other === "en" ? <FlagUS className="h-5 w-7 rounded-sm shadow-sm" /> : <FlagES className="h-5 w-7 rounded-sm shadow-sm" />}
          </Link>
          <Link href={href(locale, "/contacto")} className="btn btn-secondary hidden !px-5 text-sm lg:inline-flex">
            {t.cta.secondary}
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md text-navy hover:bg-sky lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Principal" className="animate-fade border-t border-black/5 bg-white lg:hidden">
          <ul className="container-page flex flex-col py-2 text-lg text-navy">
            {items.map((it) => (
              <li key={it.key}>
                <Link
                  href={it.to}
                  onClick={() => setOpen(false)}
                  aria-current={current(it.key) ? "page" : undefined}
                  className="flex min-h-12 items-center border-b border-black/5 aria-[current=page]:font-semibold aria-[current=page]:text-green-deep"
                >
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
