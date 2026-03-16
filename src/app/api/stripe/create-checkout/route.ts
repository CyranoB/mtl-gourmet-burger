import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import config from "@/config";
import { verifyApiAuth } from '@/libs/verify-api-auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

export async function POST(req: NextRequest) {
  try {
    // Authenticate via session cookie
    const decodedToken = await verifyApiAuth(req);
    if (!decodedToken) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }
    const uid = decodedToken.uid;
    const email = decodedToken.email;

    const { priceId } = await req.json() as { priceId?: string };

    if (!priceId) {
      return NextResponse.json({ error: 'Price ID is required' }, { status: 400 });
    }

    const currentProduct = config.stripe.products.find((prod) => prod.priceId === priceId)

    if(!currentProduct) {
      return NextResponse.json({ error: 'Product not found' }, { status: 400 });
    }

    // Get base URL
    let baseUrl = req.headers.get('origin') || req.headers.get('referer');
    if (!baseUrl || (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://'))) {
      baseUrl = process.env.NEXT_PUBLIC_APP_URL ||
                (config.domainName ? `https://${config.domainName}` : 'https://localhost:3000');
    }
    if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
      baseUrl = `https://${baseUrl}`;
    }
    baseUrl = baseUrl.replace(/\/$/, '');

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
