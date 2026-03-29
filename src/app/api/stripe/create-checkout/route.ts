import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import config from "@/config";
import { verifyApiAuth } from '@/libs/verify-api-auth';
import { stripeService } from '@/libs/stripe';
import { getBaseUrl } from '@/helpers/utils';

export async function POST(req: NextRequest) {
  if (!stripeService) {
    return NextResponse.json({ error: 'Stripe is not configured' }, { status: 503 });
  }
  const stripe = stripeService.stripe;
  try {
    // Parallelize auth verification and body parsing (independent operations)
    const [decodedToken, body] = await Promise.all([
      verifyApiAuth(req),
      req.json() as Promise<{ priceId?: string }>,
    ]);
    if (!decodedToken) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }
    const uid = decodedToken.uid;
    const email = decodedToken.email;

    const { priceId } = body;

    if (!priceId) {
      return NextResponse.json({ error: 'Price ID is required' }, { status: 400 });
    }

    const currentProduct = config.stripe.products.find((prod) => prod.priceId === priceId)

    if(!currentProduct) {
      return NextResponse.json({ error: 'Product not found' }, { status: 400 });
    }

    const baseUrl = getBaseUrl(req);

    const isSub = currentProduct.type === 'subscription'
    const mode = isSub ? 'subscription' : 'payment'

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode,
      success_url: `${baseUrl}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/cancel?session_id={CHECKOUT_SESSION_ID}`,
      customer_email: email,
      client_reference_id: uid,
      metadata: {
        priceId: priceId,
        productId: currentProduct.productId,
        userId: uid,
      },
    });

    return NextResponse.json({ sessionId: session.id, checkoutUrl: session.url });
  } catch (err) {
    console.error('Stripe API error:', err);
    if (err instanceof Stripe.errors.StripeError) {
      return NextResponse.json({ error: err.message }, { status: err.statusCode || 500 });
    }
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 });
  }
}
