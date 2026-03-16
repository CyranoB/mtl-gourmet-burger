import { cookies } from 'next/headers'
import { adminAuth } from '@/libs/firebase-admin'

export async function getServerUser() {
	const cookieStore = cookies()
	const sessionCookie = cookieStore.get('__session')?.value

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
