"use server"
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import configFile from "@/config";
import { stripeService } from '@/libs/stripe';
import emailEvents from "@/events/email-events";
import { adminAuth } from '@/libs/firebase-admin';
import {
  getSubscriptionByUserId,
  getSubscriptionByStripeCustomerId,
  getSubscriptionByStripeSubId,
  upsertSubscription,
  updateSubscriptionStatus,
} from '@/libs/firestore';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' });

export { getSubscriptionByUserId };

export async function processCheckoutSuccessWebhook(body: any, event: Stripe.Event) {
  const stripeObject: Stripe.Checkout.Session = event.data.object as Stripe.Checkout.Session;
  const session = await stripeService.findCheckoutSession(stripeObject.id);
  const customerId = session?.customer;
  const priceId = session?.line_items?.data[0]?.price.id;
  const plan = configFile.stripe.products.find((p) => p.priceId === priceId);
  if (!plan) {
    return NextResponse.json({ error: 'Plan not found' }, { status: 400 });
  }

  let customer: Stripe.Customer | null = null;
  let customerEmail: string | null = null;
  let stripeCustomerId: string | null = null;

  if (customerId) {
    try {
      customer = (await stripe.customers.retrieve(customerId as string)) as Stripe.Customer;
      customerEmail = customer.email;
      stripeCustomerId = customer.id;
    } catch (error) {
      console.error('Error retrieving customer:', error);
    }
  }

  if (!customerEmail) {
    customerEmail = session?.customer_details?.email || session?.customer_email || null;

    if (!customerEmail) {
      console.error('No customer email found in session');
      return NextResponse.json({ error: 'No customer email found for subscription' }, { status: 400 });
    }

    if (!stripeCustomerId) {
      try {
        const existingCustomers = await stripe.customers.list({
          email: customerEmail,
          limit: 1,
        });

        if (existingCustomers.data.length > 0) {
          customer = existingCustomers.data[0];
          stripeCustomerId = customer.id;
        } else {
          customer = await stripe.customers.create({
            email: customerEmail,
            metadata: {
              checkout_session_id: stripeObject.id,
              payment_type: 'one-time',
            },
          });
          stripeCustomerId = customer.id;
        }
      } catch (error) {
        console.error('Error creating/finding customer:', error);
        return NextResponse.json({ error: 'Failed to create or find customer' }, { status: 500 });
      }
    }
  }

  if (!customerEmail || !stripeCustomerId) {
    console.error('No customer email or ID found');
    return NextResponse.json({ error: 'No customer email found for subscription' }, { status: 400 });
  }

  const price = await stripe.prices.retrieve(priceId)
  if (!price) {
    return new Response('Price not found', { status: 500 })
  }

  const product = await stripe.products.retrieve(
    typeof price.product === 'string' ? price.product : price.product.id
  );
  if (!product) {
    return new Response('Product not found', { status: 500 })
  }

  const subsType = product.metadata.subscription_type || 'default'

  // Use client_reference_id (Firebase UID) as primary identity
  let uid = session?.client_reference_id;
  if (!uid) {
    // Fallback: look up user by email in Firebase Auth
    try {
      const userRecord = await adminAuth.getUserByEmail(customerEmail);
      uid = userRecord.uid;
    } catch (error) {
      console.error('Firebase user not found for email:', customerEmail);
      return NextResponse.json({ error: 'No user found for subscription' }, { status: 400 });
    }
  }

  const subsId = body?.data?.object?.subscription as string

  await upsertSubscription(uid, {
    last_stripe_cs_id: stripeObject.id,
    user_email: customerEmail,
    ...(subsId ? { sub_stripe_id: subsId } : {}),
    sub_status: 'active',
    sub_type: subsType,
    stripe_customer_id: stripeCustomerId,
  });

  emailEvents.emit('sendThanksYouEmail', customerEmail)

  return NextResponse.json({}, { status: 200 });
}

export async function processSubscriptonDelete(event: Stripe.Event) {
  const stripeObject: Stripe.Subscription = event.data.object as Stripe.Subscription;
  const subscription = await stripe.subscriptions.retrieve(stripeObject.id);
  const sub = await getSubscriptionByStripeSubId(subscription.id);

  if (sub) {
    await updateSubscriptionStatus(sub.id, 'inactive');
  }
}

export async function processInvoicePaid(body: any, event: Stripe.Event) {
  const stripeObject: Stripe.Invoice = event.data.object as Stripe.Invoice;
  const sub = await getSubscriptionByStripeCustomerId(stripeObject.customer.toString());

  const subsId = body?.data?.object?.subscription as string

  if (!subsId) {
    return new Response('Subscription is invalid', { status: 400 })
  }

  if (sub?.sub_stripe_id !== subsId) {
    return new Response('Subscription is invalid', { status: 403 })
  }

  await updateSubscriptionStatus(sub.id, 'active');
}
