'use client'
import IconButton from '@/components/icon-button'
import Logo from '@/components/logo'
import ButtonSignin from '@/components/ButtonSignin'
import NavLinks from '@/components/nav-links'
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet'
import Demo from '@/icons/demo'
import Moon from '@/icons/moon'
import OpenNav from '@/icons/open-nav'
import Pricing from '@/icons/pricing'
import RightArrow from '@/icons/right-arrow'
import Sun from '@/icons/sun'
import { ScrollToSection } from '@/utils/scroll-to-section'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { useEffect } from 'react'

const nav_links = [
	{
		icon: <Demo />,
		title: 'Features',
		link: '#features',
	},
	{
		icon: <Pricing />,
		title: 'Pricing',
		link: '#pricing',
	},
]

const ThemeSwitch = () => {
	const { setTheme } = useTheme()

	useEffect(() => {
		setTheme('system')
	}, [])

	const handleChange = (e: any) => {
		const isDark = e.target.checked
		if (isDark) {
			setTheme('dark')
		} else {
			setTheme('light')
		}
	}
	return (
		<label className='flex items-center relative w-max cursor-pointer select-none'>
			<span className='sr-only'>Toggle dark mode</span>
			<input
				type='checkbox'
				id='theme-toggle'
				aria-label='Toggle dark mode'
				onChange={handleChange}
				className='appearance-none transition-colors cursor-pointer w-14 h-11 rounded-full focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-[#B7B8BB] dark:border-dark-border bg-white'
			/>
			<span className='absolute font-medium text-xs uppercase right-1 text-white' aria-hidden='true'>
				<Sun />
			</span>
			<span className='absolute font-medium text-xs uppercase right-8 text-white' aria-hidden='true'>
				<Moon />
			</span>
			<span className='w-8 h-8 right-[21px] dark:right-[23px] absolute rounded-full transform transition-transform bg-[#0B111B] dark:bg-white' aria-hidden='true' />
		</label>
	)
}

const MobileNav = () => {
	return (
		<Sheet>
			<SheetTrigger aria-label='Open navigation menu'>
				<div className='text-black1 dark:text-white'>
					<OpenNav />
				</div>
			</SheetTrigger>
			<SheetContent className='bg-white dark:bg-black1 px-0 pt-4 border-l-0 w-[85vw] max-w-[320px]'>
				<SheetHeader>
					<SheetTitle className='text-black1 dark:text-white text-xl font-bold border-b border-[#b3b3b3] text-left pb-4 pl-4'>
						Menu
					</SheetTitle>
				</SheetHeader>
				<Link href='/' className='flex items-center gap-2 mt-8 mx-auto w-fit'>
					<Logo />
				</Link>
				<div className='my-8 mx-auto w-fit'>
					<NavLinks nav_links={nav_links} />
				</div>
				<button
					onClick={() => {
						ScrollToSection('pricing')
					}}
					className='mb-8 mx-auto w-fit block'
					type='button'
				>
					<IconButton text='Browse Professionals' icon={<RightArrow />} isSubmit={false} />
				</button>
			</SheetContent>
		</Sheet>
	)
}

const Header = () => {
	return (
		<header className='flex justify-center items-center w-full fixed top-0 z-50 bg-white dark:bg-dark-bg'>
			<nav className='max-w-[1440px] w-full flex justify-between items-center gap-4 px-4 sm:px-12 py-6' aria-label='Main navigation'>
				<Link href='/'>
					<Logo />
				</Link>
				<div className='hidden lg:block'>
					<NavLinks nav_links={nav_links} />
				</div>

				<div className='hidden lg:flex gap-8'>
					<ThemeSwitch />
					<ButtonSignin />
				</div>

				<div className='lg:hidden flex gap-2 sm:gap-4'>
					<ThemeSwitch />
					<MobileNav />
				</div>
			</nav>
		</header>
	)
}

export default Header
