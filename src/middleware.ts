import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const publicRoutes = [
	'/',
	'/sign-in',
	'/sign-up',
	'/api/stripe/create-checkout',
	'/api/webhook/stripe',
	'/api/waiting-list',
	'/api/auth/session-login',
	'/api/auth/session-logout',
	'/waiting-list',
	'/sitemap.xml',
	'/processing-page',
	'/privacy-policy',
	'/tos',
]

function isPublicRoute(pathname: string) {
	return publicRoutes.some((route) => {
		if (route === pathname) return true
		if (pathname.startsWith(route + '/')) return true
		return false
	})
}

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl

	// Allow public routes and static assets
	if (
		isPublicRoute(pathname) ||
		pathname.startsWith('/_next') ||
		pathname.startsWith('/images') ||
		pathname.includes('.')
	) {
		return NextResponse.next()
	}

	// Check for session cookie on protected routes
	const sessionCookie = request.cookies.get('__session')

	if (!sessionCookie) {
		const signInUrl = new URL('/sign-in', request.url)
		return NextResponse.redirect(signInUrl)
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
