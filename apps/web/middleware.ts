import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  // Admin IP whitelist for basic protection (expand with real SSO/MFA in prod)
  const adminPaths = ['/admin', '/api/admin']
  const isAdminPath = adminPaths.some((p) => req.nextUrl.pathname.startsWith(p))
  if (isAdminPath) {
    const whitelist = (process.env.ADMIN_IP_WHITELIST || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0]?.trim() || req.ip || ''
    if (whitelist.length > 0 && (!ip || !whitelist.includes(ip))) {
      return new NextResponse('forbidden', { status: 403 })
    }
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/report', '/api/(responses|analysis|reports|admin/:path*)', '/admin/:path*'],
}


