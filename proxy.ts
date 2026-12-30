import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { sourcesAccess } from "./lib/les-sources-preview";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === "/les-sources" || path.startsWith("/les-sources/")) {
    const access = sourcesAccess(request.headers.get("authorization"), process.env);
    if (access === "public") return NextResponse.next();
    const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
    if (access === "hidden") return new NextResponse("Not Found", { status: 404, headers });
    if (access === "challenge") return new NextResponse("Accès réservé à la préversion", { status: 401, headers: { ...headers, "WWW-Authenticate": 'Basic realm="LES SOURCES Preview", charset="UTF-8"' } });
    const response = NextResponse.next();
    for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
    return response;
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|logo-kunuz-adin\\.png|images/|extraits/).*)",
  ],
};
