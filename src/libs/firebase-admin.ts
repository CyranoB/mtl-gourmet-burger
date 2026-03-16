import { initializeApp, getApps, cert, applicationDefault } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

function initAdmin() {
	if (getApps().length > 0) {
		return getApps()[0]
	}

	// Use explicit credentials when FIREBASE_PRIVATE_KEY is set (local dev)
	if (process.env.FIREBASE_PRIVATE_KEY) {
		return initializeApp({
			credential: cert({
				projectId: process.env.FIREBASE_PROJECT_ID,
				clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
				privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
			}),
		})
	}

	// Production: use Application Default Credentials (App Hosting provides these)
	return initializeApp({
		credential: applicationDefault(),
	})
}

const app = initAdmin()

export const adminAuth = getAuth(app)
export const adminDb = getFirestore(app)
