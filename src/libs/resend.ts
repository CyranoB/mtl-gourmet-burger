import React from 'react'
import ThankYouTemplate from '@/components/email-templates/ThanksYouTemplate'
import config from '@/config'
import { getFirstAudience, createAudience } from '@/libs/firestore'
import { Resend } from 'resend'

export const isResendEnabled = Boolean(process.env.RESEND_API_KEY);

let _resend: Resend | null = null

function getResend(): Resend {
	if (!_resend) {
		_resend = new Resend(process.env.RESEND_API_KEY)
	}
	return _resend
}

class ResendService {
	public async sendThanksYouEmail(toMail: string) {
		const { data, error } = await getResend().emails.send({
			from: config.resend.fromAdmin,
			to: [toMail],
			replyTo: config.resend.forwardRepliesTo,
			subject: config.resend.subjects.thankYou,
			react: ThankYouTemplate({ email: toMail }) as React.ReactElement,
		})

		if (error) {
			throw error
		}

		return data
	}

	public async addNewEmailAddress(email: string) {
		const audience = await this.upsertAudience()
		return getResend().contacts.create({
			email,
			unsubscribed: false,
			audienceId: audience.resend_id,
		})
	}

	private async upsertAudience() {
		const audience = await getFirstAudience()

		if (audience) {
			return audience as any
		}

		const resendAudience = await getResend().audiences.create({
			name: 'Waiting List',
		})
		const {
			data: { id, name },
		} = resendAudience
		return createAudience({
			resend_id: id,
			name,
		})
	}
}

export const resendService = isResendEnabled ? new ResendService() : null;
