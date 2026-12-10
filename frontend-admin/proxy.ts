import { NextRequest, NextResponse } from "next/server";

const ADMIN_PATHS = ["/dashboard", "/categories", "/astrologers", "/gemstones"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminPath = ADMIN_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  const token = request.cookies.get("token")?.value;
  const role = request.cookies.get("role")?.value?.toLowerCase();

  if (isAdminPath && (!token || role !== "admin")) {
    const destination = new URL("/access-denied", request.url);
    destination.searchParams.set("reason", token ? "admin" : "token");
    destination.searchParams.set("returnTo", pathname);
    return NextResponse.redirect(destination);
  }

  if (pathname === "/" && token && role === "admin") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (pathname === "/" && token && role !== "admin") {
    return NextResponse.redirect(new URL("/access-denied?reason=admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/categories/:path*", "/astrologers/:path*", "/gemstones/:path*"],
};
