
import { NextResponse } from "next/server";
import { routing } from "./i18n/routing";

export function middleware(request: Request) {
  const url = new URL(request.url);

  // Exclude next.js internals
  if (url.pathname.startsWith("/_next")) return;

  // Already localized
  if (routing.locales.some((l) => url.pathname.startsWith(`/${l}`))) {
    return NextResponse.next();
  }

  // Otherwise redirect to default locale
  url.pathname = `/${routing.defaultLocale}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico).*)"]
};
