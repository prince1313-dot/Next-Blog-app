import { NextResponse } from "next/server";

export function middleware(request) {

  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // ✅ Allow login page without token
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // ✅ Protect admin routes
  if (pathname.startsWith("/admin")) {

    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
