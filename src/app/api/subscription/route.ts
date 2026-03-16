import { NextRequest, NextResponse } from 'next/server'
import { verifyApiAuth } from '@/libs/verify-api-auth'
import { getSubscriptionByUserId } from '@/libs/firestore'

export async function GET(req: NextRequest) {
	try {
		const decodedToken = await verifyApiAuth(req)

		if (!decodedToken) {
			return NextResponse.json(
				{ error: 'Unauthorized. Please provide a valid session.' },
				{ status: 401 }
			)
		}

		const subscription = await getSubscriptionByUserId(decodedToken.uid)
		const hasSubscription = subscription?.sub_status === 'active'

		return NextResponse.json({
			success: true,
			hasSubscription,
			subscription: subscription || null,
		})
	} catch (error) {
		console.error('Error fetching subscription:', error)
		return NextResponse.json(
			{
				success: false,
				error: error instanceof Error ? error.message : 'Internal server error',
			},
			{ status: 500 }
		)
	}
}
