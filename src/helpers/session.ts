import { User } from 'firebase/auth'

export async function exchangeTokenForSession(user: User): Promise<void> {
	const idToken = await user.getIdToken()
	await fetch('/api/auth/session-login', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ idToken }),
	})
}
