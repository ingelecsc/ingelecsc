import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith('/gestion')) return NextResponse.next();
  if (pathname === '/gestion/login') return NextResponse.next();

  const expectedToken = process.env.GESTION_SESSION_TOKEN;
  const session = request.cookies.get('gestion_session');
  if (!expectedToken || session?.value !== expectedToken) {
    const loginUrl = new URL('/gestion/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/gestion/:path*',
};
