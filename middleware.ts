import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = [
  "/dashboard",
  "/onboarding",
  "/plan",
  "/analytics",
  "/brain",
  "/chat",
  "/settings",
  "/notifications"
];

export function middleware(request: NextRequest) {
  const session = request.cookies.get("mindrecover_session");

  if (protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route)) && !session) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/onboarding/:path*",
    "/plan/:path*",
    "/analytics/:path*",
    "/brain/:path*",
    "/chat/:path*",
    "/settings/:path*",
    "/notifications/:path*"
  ]
};
