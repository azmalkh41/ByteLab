import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const isInstalled = process.env.INSTALLATION_COMPLETE === "true"
  const pathname = request.nextUrl.pathname

  // Allow install page always
  if (pathname.startsWith("/install") || pathname.startsWith("/api/setup")) {
    return NextResponse.next()
  }

  // If not installed and not on install page, redirect to install
  if (!isInstalled && pathname !== "/install") {
    return NextResponse.redirect(new URL("/install", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
