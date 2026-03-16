'use client'

import { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from 'firebase/auth'
import { auth } from '@/libs/firebase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignUpPage() {
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const router = useRouter()

	const handleEmailSignUp = async (e: React.FormEvent) => {
		e.preventDefault()
		setLoading(true)
		setError('')

		try {
			const userCredential = await createUserWithEmailAndPassword(auth, email, password)
			if (name) {
				await updateProfile(userCredential.user, { displayName: name })
			}
			const idToken = await userCredential.user.getIdToken()
			await fetch('/api/auth/session-login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ idToken }),
			})
			router.push('/dashboard')
		} catch (err: any) {
			setError(err.message || 'Failed to create account')
		} finally {
			setLoading(false)
		}
	}

	const handleGoogleSignUp = async () => {
		setLoading(true)
		setError('')

		try {
			const provider = new GoogleAuthProvider()
			const userCredential = await signInWithPopup(auth, provider)
			const idToken = await userCredential.user.getIdToken()
			await fetch('/api/auth/session-login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ idToken }),
			})
			router.push('/dashboard')
		} catch (err: any) {
			setError(err.message || 'Failed to sign up with Google')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-white dark:bg-black1'>
			<div className='w-full max-w-md p-8'>
				<h1 className='text-3xl font-bold text-center mb-8 text-black1 dark:text-white'>
					Create Account
				</h1>

				{error && (
					<div className='bg-red-100 text-red-700 p-3 rounded mb-4 text-sm'>
						{error}
					</div>
				)}

				<form onSubmit={handleEmailSignUp} className='space-y-4'>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
							Name
						</label>
						<input
							type='text'
							value={name}
							onChange={(e) => setName(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-black1 dark:text-white'
						/>
					</div>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
							Email
						</label>
						<input
							type='email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-black1 dark:text-white'
							required
						/>
					</div>
					<div>
						<label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
							Password
						</label>
						<input
							type='password'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-black1 dark:text-white'
							required
							minLength={6}
						/>
					</div>
					<button
						type='submit'
						disabled={loading}
						className='w-full bg-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50'
					>
						{loading ? 'Creating account...' : 'Sign Up'}
					</button>
				</form>

				<div className='my-6 flex items-center'>
					<div className='flex-1 border-t border-gray-300 dark:border-gray-600' />
					<span className='px-4 text-sm text-gray-500'>or</span>
					<div className='flex-1 border-t border-gray-300 dark:border-gray-600' />
				</div>

				<button
					onClick={handleGoogleSignUp}
					disabled={loading}
					className='w-full border border-gray-300 dark:border-gray-600 text-black1 dark:text-white py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition disabled:opacity-50'
				>
					Continue with Google
				</button>

				<p className='text-center mt-6 text-sm text-gray-600 dark:text-gray-400'>
					Already have an account?{' '}
					<Link href='/sign-in' className='text-primary font-semibold'>
						Sign in
					</Link>
				</p>
			</div>
		</div>
	)
}
