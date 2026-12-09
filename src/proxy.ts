import { NextResponse, type NextRequest } from "next/server";

const locales = ["es", "en"];
const defaultLocale = "es";

function preferredLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const first = header.split(",")[0]?.trim().slice(0, 2).toLowerCase();
  return first && locales.includes(first) ? first : defaultLocale;
}

/** Send any path without a locale prefix to /es/... or /en/... */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, images and any file with an extension
  matcher: ["/((?!_next|images|.*\\..*).*)"],
};
