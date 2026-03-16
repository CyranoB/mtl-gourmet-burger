'use client'

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
import { User, onAuthStateChanged } from 'firebase/auth'
import { auth } from '@/libs/firebase'

interface AuthContextType {
	user: User | null
	loading: boolean
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true })

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<User | null>(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		let previousUid: string | null = null

		const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
			const currentUid = firebaseUser?.uid ?? null

			// Only exchange token on actual sign-in (not token refreshes)
			if (firebaseUser && currentUid !== previousUid) {
				const idToken = await firebaseUser.getIdToken()
				await fetch('/api/auth/session-login', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ idToken }),
				})
			}

			previousUid = currentUid
			setUser(firebaseUser)
			setLoading(false)
		})

		return () => unsubscribe()
	}, [])

	const value = useMemo(() => ({ user, loading }), [user, loading])

	return (
		<AuthContext.Provider value={value}>
			{children}
		</AuthContext.Provider>
	)
}

export function useAuth() {
	return useContext(AuthContext)
}
