'use client'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const ButtonSignin = ({
	text = 'Get started',
	extraStyle,
}: {
	text?: string
	extraStyle?: string
}) => {
	const router = useRouter()
	const { user, loading } = useAuth()

	const handleClick = () => {
		if (user) {
			router.push('/dashboard')
		} else {
			router.push('/sign-in')
		}
	}

	if (loading) {
		return null
	}

	if (user) {
		return (
			<Link
				href={'/dashboard'}
				className={`btn ${
					extraStyle ? extraStyle : ''
				} flex items-center gap-2`}
			>
				{user.photoURL ? (
					<Image
						src={user.photoURL}
						alt={user.displayName?.split(' ')[0] || 'Account'}
						className='w-6 h-6 rounded-full shrink-0'
						referrerPolicy='no-referrer'
						width={24}
						height={24}
					/>
				) : (
					<span className='w-6 h-6 bg-base-300 flex justify-center items-center rounded-full shrink-0'>
						{user.displayName
							? user.displayName.charAt(0)
							: user.email?.charAt(0) || 'A'}
					</span>
				)}
				{user.displayName?.split(' ')[0] || user.email || 'Account'}
			</Link>
		)
	}

	return (
		<Button
			className={`btn bg-primary border-none scale-1 hover:scale-[1.05] transition-transform duration-300 rounded-full px-8 hover:bg-primary/90 ${
				extraStyle ? extraStyle : ''
			}`}
			onClick={handleClick}
		>
			{text}
		</Button>
	)
}

export default ButtonSignin
