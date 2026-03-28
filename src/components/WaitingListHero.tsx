'use client'
import heroBg from '@/assets/images/hero-bg1.svg'
import heroBgDark from '@/assets/images/hero-bg2.svg'
import toolsImageDark from '@/assets/images/tools1.png'
import toolsImageLight from '@/assets/images/tools2.png'
import IconButton from '@/components/icon-button'
import config from '@/config'
import Image from 'next/image'
import { useState } from 'react'
import { Toaster, toast } from 'react-hot-toast'

const avatars: {
	alt: string
	src: string
}[] = [
	{
		alt: '',
		src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3276&q=80',
	},
	{
		alt: '',
		src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
	},
	{
		alt: '',
		src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
	},
	{
		alt: '',
		src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
	},
	{
		alt: '',
		src: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3376&q=80',
	},
]

const TestimonialsAvatars = ({ priority }: { priority?: boolean }) => {
	return (
		<div className='flex flex-col sm:flex-row items-start gap-3'>
			<div className='flex -space-x-2'>
				{avatars.map((image, i) => (
					<Image
						key={i}
						src={image.src}
						alt={image.alt}
						priority={priority}
						width={48}
						height={48}
						className='inline-block size-12 rounded-full ring-2 ring-white'
					/>
				))}
			</div>

			<div className='flex flex-col justify-center items-center md:items-start gap-1'>
				<div className='rating flex' aria-hidden='true'>
					{[...Array(5)].map((_, i) => (
						<svg
							xmlns='http://www.w3.org/2000/svg'
							viewBox='0 0 20 20'
							fill='currentColor'
							className='w-5 h-5 text-yellow-500'
							key={i}
						>
							<path
								fillRule='evenodd'
								d='M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z'
								clipRule='evenodd'
							/>
						</svg>
					))}
				</div>

				<div className='text-base font-medium text-muted dark:text-muted-dark'>
					<span className='text-black1 dark:text-white'>500+</span> happy
					customers
				</div>
			</div>
		</div>
	)
}

const WaitingListHero = () => {
	const [email, setEmail] = useState('')
	const [error, setError] = useState('')

	const handleChange = (e: any) => {
		setEmail(e.target.value)
		setError('')
	}

	const validateEmail = (email: string) => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		return re.test(String(email).toLowerCase())
	}

	const handleSubmit = async (e: any) => {
		e.preventDefault()
		if (!email) {
			setError('Email is required.')
			return
		}
		if (!validateEmail(email)) {
			setError('Please enter a valid email address.')
			return
		}
		try {
			const response = await fetch('/api/waiting-list', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ email: email }),
			})

			if (!response.ok) {
				throw new Error('Network response was not ok ' + response.statusText)
			}

			const responseData = await response.json()
			console.log('Success:', responseData)
			toast.success('Successfully added to waiting list!')
			setEmail('')
		} catch (error) {
			console.error('Error:', error)
		}
	}
	return (
		<div className='relative flex justify-center items-center w-full'>
			<Image
				src={heroBg}
				alt='background'
				fill
				style={{ objectFit: 'cover' }}
				priority={true}
				className='z-0 block dark:hidden'
			/>
			<Image
				src={heroBgDark}
				alt='background'
				fill
				style={{ objectFit: 'cover' }}
				priority={true}
				className='z-0 hidden dark:block'
			/>
			<div className='relative z-10 max-w-[1440px] w-full px-4 sm:px-12 pb-12 mt-40'>
				<div className='flex justify-between lg:items-center flex-col lg:flex-row gap-8'>
					<div className='lg:w-[45%] max-w-[529px]'>
						<div className='text-muted dark:text-white mb-4 px-[5px] py-2 gap-2 text-sm font-medium border border-success rounded-[10px] w-fit'>
							<span
								className='text-white bg-success py-1 px-2 rounded-[5px] font-semibold'
								style={{ lineHeight: 'none' }}
							>
								Coming Soon
							</span>{' '}
							{config.appName} is launching soon
						</div>
						<h1 className='text-2xl sm:text-3xl lg:text-[42px] leading-tight lg:leading-[50px] font-bold tracking-tight text-black1 dark:text-white'>
							Find & Book Local Pros — Launching Soon
						</h1>
						<p className='text-muted dark:text-muted-dark text-base font-medium my-6'>
							Be the first to access our marketplace of vetted local
							professionals. Browse, book, and pay — all in one place. Join the
							waiting list to get early access.
						</p>
						<form onSubmit={handleSubmit}>
							<div className='w-full flex flex-col sm:flex-row gap-y-4 gap-x-2'>
								<Toaster position='top-center' reverseOrder={false} />
								<label htmlFor='waitlist-email' className='sr-only'>Email address</label>
								<input
									id='waitlist-email'
									type='email'
									placeholder='Your Email'
									value={email}
									onChange={handleChange}
									required
									className='border border-muted-light dark:border-muted w-full py-2 text-muted-light dark:text-muted placeholder-muted-light dark:placeholder-muted rounded-[8px] px-3 text-base font-medium bg-transparent'
								/>
								<div className='w-fit'>
									<IconButton text='Join Waiting List' isIcon={true} />
								</div>
							</div>
						</form>
						<p className='mt-4 mb-8 text-xs font-semibold text-muted dark:text-muted'>
							Homeowners{'   '}|{'   '}Professionals{'   '}|{'   '}Small
							Businesses
						</p>
						<TestimonialsAvatars />
					</div>
					<div className=''>
						<Image
							src={toolsImageDark}
							alt='tools'
							width={550}
							height={550}
							priority={true}
							className='object-contain lg:w-[550px] mx-auto block dark:hidden'
						/>
						<Image
							src={toolsImageLight}
							alt='tools'
							width={550}
							height={550}
							priority={true}
							className='object-contain lg:w-[550px] mx-auto hidden dark:block'
						/>
					</div>
				</div>
			</div>
		</div>
	)
}

export default WaitingListHero
