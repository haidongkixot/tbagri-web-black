export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Step = { title: string; text: string };

export type Content = {
  meta: { title: string; description: string };
  nav: {
    home: string;
    intro: string;
    products: string;
    stores: string;
    contact: string;
    menu: string;
    close: string;
    switchTo: string;
    skip: string;
  };
  cta: {
    /** Primary action, used once per screen */
    primary: string;
    /** Short secondary action (header, cycle wheel) */
    secondary: string;
  };
  hero: { title: string; subtitle: string; imageAlt: string };
  intro: {
    lead: string;
    paragraphs: string[];
    audiences: { label: string; alt: string }[];
    band: { title: string; text: string };
  };
  cycle: {
    title: string;
    start: string;
    centerTitle: string;
    centerText: string;
    steps: string[];
  };
  philosophy: {
    title: string;
    text: string;
    slides: { label: string; alt: string }[];
    prev: string;
    next: string;
  };
  service: { title: string; items: string[]; imageAlt: string };
  productGroup: { title: string; steps: Step[]; stepLabel: string };
  inputs: { title: string; steps: Step[] };
  machinery: {
    title: string;
    cards: Step[];
    prev: string;
    next: string;
  };
  postHarvest: {
    title: string;
    flow: string[];
    tabs: Step[];
  };
  digital: {
    title: string;
    subtitle: string;
    text: string;
    cards: Step[];
    imageAlt: string;
  };
  benefit: {
    title: string;
    items: Step[];
    inviteTitle: string;
    inviteText: string;
  };
  footer: {
    company: string;
    contactTitle: string;
    address: string;
    email: string;
    phone: string;
    aboutTitle: string;
    about: string[];
    rights: string;
  };
  productsPage: { title: string; intro: string };
  storesPage: {
    title: string;
    intro: string;
    stores: { name: string; address: string; hours: string; phone: string }[];
    directions: string;
    pending: string;
  };
  contactPage: {
    title: string;
    intro: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      org: string;
      message: string;
    };
    placeholders: {
      name: string;
      email: string;
      phone: string;
      org: string;
      message: string;
    };
    optional: string;
    submit: string;
    sending: string;
    errors: {
      name: string;
      email: string;
      message: string;
    };
    notice: string;
    infoTitle: string;
  };
};
