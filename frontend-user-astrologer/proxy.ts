import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const privateRouteRoots = ["/kundali", "/account", "/profile", "/checkout"];

function hasUsableToken(token?: string) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return true;
  try {
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp !== "number" || payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isPrivateRoute = privateRouteRoots.some(
    (root) => pathname === root || pathname.startsWith(`${root}/`),
  );
  if (!isPrivateRoute || hasUsableToken(request.cookies.get("token")?.value))
    return NextResponse.next();

  const destination = new URL("/auth-required", request.url);
  destination.searchParams.set("from", `${pathname}${search}`);
  return NextResponse.redirect(destination);
}

export const config = {
  matcher: ["/kundali/:path*", "/account/:path*", "/profile/:path*", "/checkout/:path*"],
};
