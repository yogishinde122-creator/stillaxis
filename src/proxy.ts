import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/adminSession";

// Next.js 16 renamed "middleware" to "proxy" (runs on the Node.js runtime).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Login page and Login API are public
  if (pathname === "/admin/login" || pathname === "/api/admin/login") {
    return NextResponse.next();
  }

  const isAuthenticated = verifySessionToken(
    request.cookies.get(ADMIN_COOKIE)?.value
  );

  // Protect Admin API routes
  if (pathname.startsWith("/api/admin") && !isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Protect Admin UI pages
  if (pathname.startsWith("/admin") && !isAuthenticated) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
