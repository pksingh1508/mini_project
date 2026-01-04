import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decrypt, type SessionPayload } from '@/lib/session'

export async function middleware(request: NextRequest) {
  const cookie = request.cookies.get('bookify_session')?.value
  const session = (await decrypt(cookie)) as SessionPayload | null

  // 1. Protect Seller Routes
  if (request.nextUrl.pathname.startsWith('/seller')) {
    if (!session || session.role !== 'seller') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  // 2. Protect Checkout/Orders (if we have them later)
  // For now, allow buyers to roam freely except for specific buyer-only pages? 
  // Maybe just ensure they are logged in for checkout.
  
  // 3. Redirect logged-in users away from auth pages
  if (session && (request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/signup')) {
     if (session.role === 'seller') {
       return NextResponse.redirect(new URL('/seller/dashboard', request.url))
     } else {
       return NextResponse.redirect(new URL('/', request.url))
     }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/seller/:path*', '/login', '/signup'],
}
