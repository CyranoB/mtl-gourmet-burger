import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { stripeService } from "@/libs/stripe";
import { processSubscriptionDelete, processInvoicePaid, processCheckoutSuccessWebhook } from "../../actions";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  if (!stripeService) {
    return NextResponse.json({ error: 'Stripe is not configured' }, { status: 503 });
  }

  const textParsedBody = await req.text();
  const signature = (await headers()).get("stripe-signature");
  let event: Stripe.Event;

  try {
    event = stripeService.stripe.webhooks.constructEvent(textParsedBody, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed. ${err.message}`);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  const body = JSON.parse(textParsedBody);

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        return await processCheckoutSuccessWebhook(body, event)
      }
      case "checkout.session.expired": {
        break;
      }
      case "customer.subscription.updated": {
        break;
      }
      case "customer.subscription.deleted": {
        await processSubscriptionDelete(event)
        break;
      }
      case "invoice.paid": {
        await processInvoicePaid(body, event)
        break;
      }
      case "invoice.payment_failed":
        break;
      default:
    }
  } catch (e: any) {
    console.error("stripe error: ", e.message);
  }
  return NextResponse.json({});
}
