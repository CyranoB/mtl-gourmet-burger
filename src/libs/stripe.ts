import Stripe from "stripe";

export const isStripeEnabled = Boolean(process.env.STRIPE_SECRET_KEY);

class StripeService {
  public stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    typescript: true,
  });

  public async createCustomerPortal(customerId: string, returnUrl: string): Promise<string> {
    const portalSession = await this.stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });
    return portalSession.url;
  }

  public async findCheckoutSession(sessionId: string) {
    try {
      const session = await this.stripe.checkout.sessions.retrieve(sessionId, {
        expand: ["line_items"],
      });
      return session;
    } catch (e) {
      console.error(e);
      return null;
    }
  }

}

export const stripeService = isStripeEnabled ? new StripeService() : null;
