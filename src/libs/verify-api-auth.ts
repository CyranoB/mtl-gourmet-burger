import { NextRequest } from 'next/server'
import { adminAuth } from '@/libs/firebase-admin'

export async function verifyApiAuth(req: NextRequest) {
	const sessionCookie = req.cookies.get('__session')?.value

	if (!sessionCookie) {
		return null
	}

	try {
		const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true)
		return decodedClaims
	} catch (error) {
		return null
	}
}
