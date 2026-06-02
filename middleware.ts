import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Admin paths require admin token
  if (pathname.startsWith('/admin/panel')) {
    const adminToken = request.cookies.get('adminToken')?.value;
    
    if (!adminToken) {
      // Check localStorage won't work in middleware, so we'll handle this in the component
      // This is just a reminder that admin routes should be protected
      return NextResponse.next();
    }
  }

  // Protected user routes
  if (
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/chat') ||
    pathname.startsWith('/game') ||
    pathname.startsWith('/store')
  ) {
    // Auth check is handled by AuthGuard component
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
