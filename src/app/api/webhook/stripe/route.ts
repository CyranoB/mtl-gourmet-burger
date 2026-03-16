import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { stripe, webhookSecret } from "@/constants/stripe";
import { processSubscriptonDelete, processInvoicePaid, processCheckoutSuccessWebhook } from "../../actions";

export async function POST(req: NextRequest) {
  const textParsedBody = await req.text();
  const signature = headers().get("stripe-signature");
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(textParsedBody, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed. ${err.message}`);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const body = JSON.parse(textParsedBody);
        return processCheckoutSuccessWebhook(body, event)
      }
      case "checkout.session.expired": {
        break;
      }
      case "customer.subscription.updated": {
        break;
      }
      case "customer.subscription.deleted": {
        processSubscriptonDelete(event)
        break;
      }
      case "invoice.paid": {
        const body = JSON.parse(textParsedBody);
        processInvoicePaid(body, event)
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
