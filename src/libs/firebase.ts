import { initializeApp, getApps } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'

const firebaseConfig = {
	apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'dummy-key-for-build',
	authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'localhost',
	projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'demo-project',
	appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:000:web:000',
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

const auth = getAuth(app)
const db = getFirestore(app)

if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
	try {
		connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true })
		connectFirestoreEmulator(db, 'localhost', 8080)
	} catch (e) {
		// Already connected
	}
}

export { app, auth, db }
