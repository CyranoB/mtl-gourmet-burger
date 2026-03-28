import { Providers } from '@/components/providers'
import { getSEOTags } from '@/libs/seo'
import { AuthProvider } from '@/contexts/AuthContext'
import { Viewport } from 'next'
import { Inter } from 'next/font/google'
import { ReactNode } from 'react'

import '@/assets/styles/globals.scss'
import { Header } from '@/layout'

const font = Inter({ subsets: ['latin'], display: 'swap' })

export const viewport: Viewport = {
	themeColor: '#000000',
	width: 'device-width',
	initialScale: 1,
}

export const metadata = getSEOTags()

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang='en' suppressHydrationWarning>
			<body className={font.className}>
				<Providers>
					<AuthProvider>
						<Header />
						<main className='min-h-screen pt-24 bg-background'>{children}</main>
					</AuthProvider>
				</Providers>
			</body>
		</html>
	)
}
