import { NextResponse, NextRequest } from "next/server";
import { stripeService } from "@/libs/stripe";
import { getSubscriptionByUserId } from "@/libs/firestore";
import { verifyApiAuth } from "@/libs/verify-api-auth";
import config from "@/config";

export async function POST(req: NextRequest) {
  const decodedToken = await verifyApiAuth(req);

  if (!decodedToken) {
    return NextResponse.json(
      { error: "Not signed in" },
      { status: 401 }
    );
  }

  try {
    const subscription = await getSubscriptionByUserId(decodedToken.uid);

    if (!subscription?.stripe_customer_id) {
      return NextResponse.json(
        { error: "You don't have a billing account yet. Make a purchase first." },
        { status: 400 }
      );
    }

    let baseUrl = req.headers.get('origin') || req.headers.get('referer');
    if (!baseUrl || (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://'))) {
      baseUrl = process.env.NEXT_PUBLIC_APP_URL ||
                (config.domainName ? `https://${config.domainName}` : 'https://localhost:3000');
    }
    if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
      baseUrl = `https://${baseUrl}`;
    }
    baseUrl = baseUrl.replace(/\/$/, '');

    const returnUrl = `${baseUrl}/dashboard`
    const stripePortalUrl = await stripeService.createCustomerPortal(subscription.stripe_customer_id, returnUrl);

    return NextResponse.json({ url: stripePortalUrl });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e?.message }, { status: 500 });
  }
}
