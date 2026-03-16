import { cache } from 'react'
import { adminDb } from '@/libs/firebase-admin'
import { Subscription } from '@/types/subscription'

const subscriptionsRef = adminDb.collection('subscriptions')
const audiencesRef = adminDb.collection('audiences')

export const getSubscriptionByUserId = cache(async (uid: string): Promise<Subscription | null> => {
	const doc = await subscriptionsRef.doc(uid).get()
	if (!doc.exists) return null
	return { id: doc.id, ...doc.data() } as Subscription
})

export const getSubscriptionByStripeCustomerId = cache(async (stripeCustomerId: string): Promise<Subscription | null> => {
	const snapshot = await subscriptionsRef
		.where('stripe_customer_id', '==', stripeCustomerId)
		.limit(1)
		.get()
	if (snapshot.empty) return null
	const doc = snapshot.docs[0]
	return { id: doc.id, ...doc.data() } as Subscription
})

export const getSubscriptionByStripeSubId = cache(async (stripeSubId: string): Promise<Subscription | null> => {
	const snapshot = await subscriptionsRef
		.where('sub_stripe_id', '==', stripeSubId)
		.limit(1)
		.get()
	if (snapshot.empty) return null
	const doc = snapshot.docs[0]
	return { id: doc.id, ...doc.data() } as Subscription
})

export async function upsertSubscription(uid: string, data: Partial<Subscription>) {
	const { id, ...writeData } = data as any
	await subscriptionsRef.doc(uid).set(
		{
			...writeData,
			updatedAt: new Date(),
		},
		{ merge: true }
	)
}

export async function updateSubscriptionStatus(uid: string, status: string) {
	await subscriptionsRef.doc(uid).update({
		sub_status: status,
		updatedAt: new Date(),
	})
}

export async function getFirstAudience() {
	const snapshot = await audiencesRef.limit(1).get()
	if (snapshot.empty) return null
	const doc = snapshot.docs[0]
	return { id: doc.id, ...doc.data() }
}

export async function createAudience(data: { resend_id: string; name: string }) {
	const writeData = { ...data, createdAt: new Date() }
	const docRef = await audiencesRef.add(writeData)
	return { id: docRef.id, ...writeData }
}
