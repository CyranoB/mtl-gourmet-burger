export interface ConfigProps {
  appName: string;
  appDescription: string;
  domainName: string;
  stripe: { products: StripeProduct[] };
  colors: { theme: string; main: string };
  resend: {
    fromAdmin: string;
    supportEmail?: string;
    forwardRepliesTo?: string;
    subjects?: { [key: string]: string }
  };
}
