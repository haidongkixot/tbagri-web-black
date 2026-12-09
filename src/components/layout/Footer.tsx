import Image from "next/image";
import { Facebook, Mail, Phone, Pin, WhatsApp } from "@/components/ui/icons";
import type { Content, Locale } from "@/content";

export function Footer({ t }: { locale: Locale; t: Content }) {
  const f = t.footer;
  return (
    <footer className="relative overflow-hidden bg-green pb-24 text-white lg:pb-0">
      <Image
        src="/images/stalk-footer.png"
        alt=""
        width={400}
        height={521}
        className="pointer-events-none absolute -bottom-6 right-[6%] hidden w-56 opacity-90 md:block"
      />
      <div className="container-page relative grid gap-10 py-14 md:grid-cols-[1.1fr_1.2fr_1fr] md:py-16">
        <div>
          <Image src="/images/logo-white.png" alt="TBAgri" width={272} height={110} className="h-14 w-auto" />
          <p className="mt-5 max-w-56 text-lg font-semibold uppercase leading-tight">{f.company}</p>
          <div className="mt-6 flex gap-2">
            <a href="https://wa.me/5350509999" aria-label="WhatsApp" className="grid size-11 place-items-center rounded-full hover:bg-white/15">
              <WhatsApp className="size-7" />
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook" className="grid size-11 place-items-center rounded-full hover:bg-white/15">
              <Facebook className="size-7" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">{f.contactTitle}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <Pin className="mt-0.5 size-5 shrink-0" />
              <span className="max-w-64">{f.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 shrink-0" />
              <a href={`mailto:${f.email}`} className="m-link">{f.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-5 shrink-0" />
              <a href={`tel:${f.phone.replace(/\s/g, "")}`} className="m-link">{f.phone}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">{f.aboutTitle}</h2>
          <ul className="mt-4 space-y-1.5 text-sm">
            {f.about.map((item) => (
              <li key={item}>
                <span className="m-link cursor-default">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page relative pb-8 text-xs text-white/90">
        © {new Date().getFullYear()} TBAgri. {f.rights}
      </div>
    </footer>
  );
}
