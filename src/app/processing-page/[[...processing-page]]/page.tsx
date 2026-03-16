'use client'

import PriceItem from '@/components/PriceItem'
import config from '@/config'
import { handleCheckoutProcess } from '@/helpers/checkout'
import { useAuth } from '@/contexts/AuthContext'
import { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '@/libs/firebase'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useMemo } from 'react'
import Link from 'next/link'

export default function ProcessingPage() {
	const { user, loading: authLoading } = useAuth()
	const pathname = usePathname()
	const searchParams = useSearchParams()
	const queryString = searchParams.toString()
	const priceId = searchParams.get('priceId')

	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const [signUpLoading, setSignUpLoading] = useState(false)

	const priceIdFromLocal = useMemo(() => {
		if (typeof window === 'undefined') return null

		let id = localStorage.getItem('priceId')

		if (!id && !!priceId) {
			localStorage.setItem('priceId', priceId)
			id = priceId
		}
		return id
	}, [priceId])

	const pricesRenderList = useMemo(() => {
		if (!!priceIdFromLocal) {
			return config.stripe.products.filter(
				item => item.priceId === priceIdFromLocal
			)
		}
		return config.stripe.products
	}, [priceIdFromLocal])

	useEffect(() => {
		if (!!priceIdFromLocal && !!user) {
			setTimeout(() => {
				handleCheckoutProcess(
					priceIdFromLocal as string,
					() => {},
					() => {}
				)
			}, 4000)
		}
	}, [queryString, user])

	const handleSignUp = async (e: React.FormEvent) => {
		e.preventDefault()
		setSignUpLoading(true)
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
		} catch (err: any) {
			setError(err.message || 'Failed to create account')
		} finally {
			setSignUpLoading(false)
		}
	}

	const checkoutDisable = !user || !!priceIdFromLocal

	return (
		<div className='min-h-screen flex flex-col lg:flex-row'>
			{/* Create Account Section */}
			<div className='lg:w-1/2 w-[100%] flex items-center justify-center p-8 bg-white dark:bg-black1'>
				<div className='w-full max-w-md'>
					{!user ? (
						<div>
							<h2 className='text-2xl font-bold mb-6 text-black1 dark:text-white'>
								Create Account
							</h2>
							{error && (
								<div className='bg-red-100 text-red-700 p-3 rounded mb-4 text-sm'>
									{error}
								</div>
							)}
							<form onSubmit={handleSignUp} className='space-y-4'>
								<input
									type='text'
									placeholder='Name'
									value={name}
									onChange={(e) => setName(e.target.value)}
									className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-black1 dark:text-white'
								/>
								<input
									type='email'
									placeholder='Email'
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-black1 dark:text-white'
									required
								/>
								<input
									type='password'
									placeholder='Password'
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-black1 dark:text-white'
									required
									minLength={6}
								/>
								<button
									type='submit'
									disabled={signUpLoading}
									className='w-full bg-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50'
								>
									{signUpLoading ? 'Creating account...' : 'Sign Up'}
								</button>
							</form>
							<p className='text-center mt-4 text-sm text-gray-600 dark:text-gray-400'>
								Already have an account?{' '}
								<Link href='/sign-in' className='text-primary font-semibold'>
									Sign in
								</Link>
							</p>
						</div>
					) : (
						<div className='text-center'>
							<h2 className='text-2xl font-semibold mb-4 text-black1 dark:text-white'>
								Account Created Successfully!
							</h2>
							<p className='mb-6 text-gray-600 dark:text-gray-400'>
								Welcome! You can now proceed with your payment.
							</p>
						</div>
					)}
				</div>
			</div>

			{/* Splitter */}
			<div className='hidden md:block w-px bg-gray-300 dark:bg-gray-50/20'></div>

			{/* Payment Checkout Section */}
			<div className='lg:w-1/2 w-[100%] flex items-center justify-center p-8 bg-gray-50 dark:bg-black1'>
				<div className='w-full'>
					<h2 className='text-2xl font-semibold mb-14 text-black1 dark:text-white'>
						Payment Checkout
					</h2>
					<div className='bg-gray-50 dark:bg-black1 flex items-center justify-center rounded'>
						<div className='flex flex-col 2xl:flex-row gap-8 max-w-4xl mx-auto'>
							{pricesRenderList.map(price => (
								<PriceItem
									disabled={checkoutDisable}
									item={price}
									key={price.priceId}
								/>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
