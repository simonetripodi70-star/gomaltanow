import { NextRequest, NextResponse } from "next/server";

const LOCALE_PREFIX = /^\/(it|pl|fr|de|es|uk)(?=\/|$)/;

export function middleware(request: NextRequest) {
  // Pagine tradotte: passa la lingua al layout (attributo lang della pagina)
  const locale = request.nextUrl.pathname.match(LOCALE_PREFIX)?.[1];
  if (locale) {
    const headers = new Headers(request.headers);
    headers.set("x-locale", locale);
    const response = NextResponse.next({ request: { headers } });
    // Traduzioni automatiche: visibili ai lettori ma non indicizzate da Google
    response.headers.set("X-Robots-Tag", "noindex, follow");
    return response;
  }

  const isDevelopment = process.env.NODE_ENV === "development";

  const username =
    process.env.AI_WRITER_ADMIN_USERNAME ||
    (isDevelopment ? "simone" : undefined);

  const password =
    process.env.AI_WRITER_ADMIN_PASSWORD ||
    (isDevelopment ? "gomaltanow-local" : undefined);

  if (!username || !password) {
    return new NextResponse(
      "AI Writer admin access is not configured.",
      { status: 503 },
    );
  }

  const authorization = request.headers.get("authorization");

  if (authorization?.startsWith("Basic ")) {
    try {
      const credentials = atob(authorization.slice(6));
      const separator = credentials.indexOf(":");

      if (
        separator > -1 &&
        credentials.slice(0, separator) === username &&
        credentials.slice(separator + 1) === password
      ) {
        return NextResponse.next();
      }
    } catch {
      // Le credenziali non valide vengono gestite sotto.
    }
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="GoMaltaNow AI Writer"',
    },
  });
}

export const config = {
  matcher: [
    "/admin/ai-writer/:path*",
    "/api/ai-writer/:path*",
    "/api/admin/articles/:path*",
    "/admin/translate",
    "/admin/translate/:path*",
    "/api/admin/translate",
    "/api/admin/translate/:path*",
    "/(it|pl|fr|de|es|uk)",
    "/(it|pl|fr|de|es|uk)/:path*",
  ],
};