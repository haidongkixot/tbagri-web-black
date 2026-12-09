import { en } from "./en";
import { es } from "./es";
import type { Content, Locale } from "./types";

export * from "./types";

const content: Record<Locale, Content> = { es, en };

export function getContent(locale: Locale): Content {
  return content[locale];
}

/** Build a path for the given locale, e.g. href("es", "/contacto") -> "/es/contacto". */
export function href(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}
