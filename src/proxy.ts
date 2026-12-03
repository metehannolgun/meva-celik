import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * Locale routing. Turkish (the default) has no URL prefix and is served internally from
 * `/tr/...`; English and Arabic live under `/en/...` and `/ar/...`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // `/tr/hizmetler` → `/hizmetler`: one canonical URL for the default language.
  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if ((locales as readonly string[]).includes(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals and anything with a file extension (images, sitemap.xml, robots.txt...).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
