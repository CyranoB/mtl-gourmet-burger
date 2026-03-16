interface StripePrice {
  priceId: string;
  productId: string;
  title: string;
  subtitle: string;
  price: number;
  isBest?: boolean;
  linkTitle: string;
  featuresTitle: string;
  features: { title: string; disabled: boolean }[];
}

interface StripeOneTime extends StripePrice {
  type: 'one-time';
}

interface StripePlan extends StripePrice {
  type: 'subscription';
  period: string;
}

type StripeProduct = StripeOneTime | StripePlan;
