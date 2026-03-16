import { NextResponse } from 'next/server'
import { adminAuth } from '@/libs/firebase-admin'

export async function POST(req: Request) {
	try {
		const { idToken } = await req.json()

		if (!idToken) {
			return NextResponse.json({ error: 'ID token required' }, { status: 400 })
		}

		// Verify the ID token
		await adminAuth.verifyIdToken(idToken)

		// Create a session cookie (5 days)
		const expiresIn = 60 * 60 * 24 * 5 * 1000 // 5 days in ms
		const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn })

		const response = NextResponse.json({ status: 'success' })
		response.cookies.set('__session', sessionCookie, {
			maxAge: expiresIn / 1000,
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			path: '/',
		})

		return response
	} catch (error) {
		console.error('Session login error:', error)
		return NextResponse.json({ error: 'Failed to create session' }, { status: 401 })
	}
}
