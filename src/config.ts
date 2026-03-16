import { ConfigProps } from '@/types'
import themes from 'daisyui/src/theming/themes'

const config: ConfigProps = {
	appName: 'SkeletonApp',
	appDescription:
		'The service marketplace for booking appointments with local professionals.',
	domainName: 'website.name',
	stripe: {
		products: [
			{
				type: 'one-time',
				title: 'your-title',
				productId: 'your-product-id',
				subtitle: 'Per month price',
				price: 25,
				isBest: true,
				linkTitle: 'Get Started',
				featuresTitle: 'Features',
				priceId: 'your-price-id',
				features: [
					{
						title: 'Feature 1',
						disabled: false,
					},
					{
						title: 'Feature 2',
						disabled: true,
					},
				],
			},
			{
				type: 'subscription',
				period: 'year',
				productId: 'your-product-id',
				title: 'Year',
				subtitle: 'Per year price',
				price: 25,
				linkTitle: 'Subscribe Yearly',
				featuresTitle: 'Features VIP',
				priceId: 'your-price-id',
				features: [
					{
						title: 'Feature 1',
						disabled: false,
					},
					{
						title: 'Feature 2',
						disabled: false,
					},
				],
			},
		],
	},
	colors: {
		theme: 'light',
		main: themes['light']['primary'],
	},
	resend: {
		fromAdmin: `Support <hello@website.name>`,
		supportEmail: 'hello@website.name',
		forwardRepliesTo: 'hello@website.name',
		subjects: {
			thankYou: 'Welcome to SkeletonApp',
		},
	},
}

export default config
