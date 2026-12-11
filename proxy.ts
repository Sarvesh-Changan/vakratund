import { NextResponse, type NextRequest } from "next/server";

function configuredCanonicalUrl(): URL | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configured) return null;
  try {
    const url = new URL(configured);
    return url.protocol === "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ? url : null;
  } catch {
    return null;
  }
}

function isLocalHost(host: string): boolean {
  return ["localhost", "127.0.0.1", "[::1]"].includes(host.toLowerCase());
}

function withRobotsHeaders(response: NextResponse, value: string): NextResponse {
  response.headers.set("X-Robots-Tag", value);
  return response;
}

export function proxy(request: NextRequest): NextResponse {
  const canonicalBase = configuredCanonicalUrl();
  const pathname = request.nextUrl.pathname;
  const requestHost = request.nextUrl.hostname.toLowerCase();
  const isPreviewHost = requestHost.endsWith(".vercel.app");
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const isThankYou = /(?:^|\/)(?:thank-you)(?:\/|$)/.test(pathname);

  if (isPreviewHost) {
    const response = NextResponse.next();
    if (canonicalBase) response.headers.set("Link", `<${new URL(pathname, canonicalBase).href}>; rel="canonical"`);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  if (canonicalBase && !isLocalHost(requestHost) && requestHost !== canonicalBase.hostname.toLowerCase()) {
    return NextResponse.redirect(new URL(`${pathname}${request.nextUrl.search}`, canonicalBase), 301);
  }

  const requestHeaders = new Headers(request.headers);
  if (isAdmin) requestHeaders.set("x-admin-request-path", `${pathname}${request.nextUrl.search}`);
  const response = NextResponse.next({ request: { headers: requestHeaders } });

  if (isAdmin) {
    response.headers.set("Cache-Control", "no-store");
    withRobotsHeaders(response, "noindex, nofollow, noarchive");
  } else if (isThankYou) {
    withRobotsHeaders(response, "noindex, nofollow");
  } else if (request.nextUrl.search) {
    const canonical = canonicalBase ? new URL(pathname, canonicalBase) : null;
    if (canonical) response.headers.set("Link", `<${canonical.href}>; rel="canonical"`);
    withRobotsHeaders(response, "noindex, follow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2?)$).*)"],
};
