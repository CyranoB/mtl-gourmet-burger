export interface Subscription {
	id: string
	user_email: string
	sub_status: string
	sub_type: string
	stripe_customer_id: string
	sub_stripe_id: string
	last_stripe_cs_id: string
	createdAt: Date
	updatedAt: Date
}
