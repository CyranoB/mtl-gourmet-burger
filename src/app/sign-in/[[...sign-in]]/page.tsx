'use client'

import { useState } from 'react'
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '@/libs/firebase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { exchangeTokenForSession } from '@/helpers/session'
import { getAuthErrorMessage } from '@/helpers/auth-errors'

export default function SignInPage() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const [resetSent, setResetSent] = useState(false)
	const router = useRouter()

	const handleForgotPassword = async () => {
		if (!email) {
			setError('Please enter your email address first.')
			return
		}
		setLoading(true)
		setError('')
		try {
			await sendPasswordResetEmail(auth, email)
			setResetSent(true)
		} catch (err: any) {
			setError(getAuthErrorMessage(err))
		} finally {
			setLoading(false)
		}
	}

	const handleEmailSignIn = async (e: React.FormEvent) => {
		e.preventDefault()
		setLoading(true)
		setError('')

		try {
			const userCredential = await signInWithEmailAndPassword(auth, email, password)
			await exchangeTokenForSession(userCredential.user)
			router.push('/dashboard')
		} catch (err: any) {
			setError(getAuthErrorMessage(err))
		} finally {
			setLoading(false)
		}
	}

	const handleGoogleSignIn = async () => {
		setLoading(true)
		setError('')

		try {
			const provider = new GoogleAuthProvider()
			const userCredential = await signInWithPopup(auth, provider)
			await exchangeTokenForSession(userCredential.user)
			router.push('/dashboard')
		} catch (err: any) {
			setError(getAuthErrorMessage(err))
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-white dark:bg-black1'>
			<div className='w-full max-w-md p-8'>
				<h1 className='text-3xl font-bold text-center mb-8 text-black1 dark:text-white'>
					Sign In
				</h1>

				{error && (
					<div role='alert' className='bg-red-100 text-red-700 p-3 rounded mb-4 text-sm'>
						{error}
					</div>
				)}

				{resetSent && (
					<div role='status' className='bg-green-100 text-green-700 p-3 rounded mb-4 text-sm'>
						Password reset email sent. Check your inbox.
					</div>
				)}

				<form onSubmit={handleEmailSignIn} className='space-y-4'>
					<div>
						<label htmlFor='signin-email' className='block text-sm font-medium text-muted dark:text-muted-dark mb-1'>
							Email
						</label>
						<input
							id='signin-email'
							type='email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className='w-full px-4 py-3 border border-warm-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card-from text-black1 dark:text-white'
							required
						/>
					</div>
					<div>
						<label htmlFor='signin-password' className='block text-sm font-medium text-muted dark:text-muted-dark mb-1'>
							Password
						</label>
						<input
							id='signin-password'
							type='password'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className='w-full px-4 py-3 border border-warm-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card-from text-black1 dark:text-white'
							required
						/>
					</div>
					<div className='flex justify-end'>
						<button
							type='button'
							onClick={handleForgotPassword}
							className='text-sm text-primary font-medium hover:underline'
						>
							Forgot password?
						</button>
					</div>
					<button
						type='submit'
						disabled={loading}
						className='w-full bg-primary text-white py-3 rounded-lg font-semibold hover:scale-[1.02] transition-transform duration-300 disabled:opacity-50'
					>
						{loading ? 'Signing in...' : 'Sign In'}
					</button>
				</form>

				<div className='my-6 flex items-center'>
					<div className='flex-1 border-t border-warm-200 dark:border-dark-border' />
					<span className='px-4 text-sm text-muted'>or</span>
					<div className='flex-1 border-t border-warm-200 dark:border-dark-border' />
				</div>

				<button
					onClick={handleGoogleSignIn}
					disabled={loading}
					className='w-full border border-warm-200 dark:border-dark-border text-black1 dark:text-white py-3 rounded-lg font-semibold hover:bg-warm-50 dark:hover:bg-dark-card-from transition disabled:opacity-50'
				>
					Continue with Google
				</button>

				<p className='text-center mt-6 text-sm text-muted dark:text-muted-dark'>
					Don&apos;t have an account?{' '}
					<Link href='/sign-up' className='text-primary font-semibold'>
						Sign up
					</Link>
				</p>
			</div>
		</div>
	)
}
