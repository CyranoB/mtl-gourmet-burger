import ThankYouPopup from '@/components/ThankyouPopUp'
import StripePortalButton from '@/components/StripePortalButton'
import { getServerUser } from '@/libs/auth-server'
import { getSubscriptionByUserId } from '@/libs/firestore'
import { redirect } from 'next/navigation'

export default async function Dashboard() {
	const user = await getServerUser()

	if (!user) {
		redirect('/sign-in')
	}

	const sub = await getSubscriptionByUserId(user.uid)
	const isInactive = sub ? sub?.sub_status !== 'active' : true

	if (isInactive) {
		redirect('/processing-page')
	}

	return (
		<div className='max-w-4xl mx-auto px-4 py-12'>
			<h1 className='text-3xl font-bold text-black1 dark:text-white mb-6'>
				Dashboard
			</h1>
			<div className='bg-white dark:bg-dark-card-from rounded-lg shadow p-6 mb-6'>
				<h2 className='text-xl font-semibold text-black1 dark:text-white mb-2'>
					Subscription Status
				</h2>
				<p className='text-success font-medium'>
					Active — {sub?.sub_type || 'Standard'}
				</p>
			</div>
			<StripePortalButton />
			<ThankYouPopup />
		</div>
	)
}
