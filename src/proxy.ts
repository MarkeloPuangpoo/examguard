import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { auth } from "@/lib/auth"

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protected routes prefixes
  const isDashboardRoute = pathname.startsWith("/dashboard")
  const isExamRoute = pathname.startsWith("/exam") && !pathname.includes("/api/")

  if (isDashboardRoute || isExamRoute) {
    const session = await auth()
    
    if (!session?.user) {
      const loginUrl = new URL("/login", request.url)
      loginUrl.searchParams.set("callbackUrl", encodeURI(pathname))
      return NextResponse.redirect(loginUrl)
    }

    // Role-based protection
    if (isDashboardRoute) {
      const role = session.user.role
      if (pathname.startsWith("/dashboard/teacher") && role !== "TEACHER") {
        return NextResponse.redirect(new URL("/dashboard/student", request.url))
      }
      if (pathname.startsWith("/dashboard/student") && role !== "STUDENT") {
        return NextResponse.redirect(new URL("/dashboard/teacher", request.url))
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}
