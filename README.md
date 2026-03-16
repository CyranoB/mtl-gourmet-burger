# skeleton-app

A Firebase-native Next.js 14 SaaS boilerplate for service marketplaces and appointment booking platforms. Ships with authentication, payments, email, and a full landing page — ready to customize and deploy.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Auth**: Firebase Auth (email/password + Google)
- **Database**: Firestore
- **Payments**: Stripe (subscriptions + one-time)
- **Email**: Resend + React Email
- **Styling**: Tailwind CSS + DaisyUI + shadcn/ui
- **Deployment**: Firebase App Hosting

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase CLI (`npm install -g firebase-tools`)
- A Firebase project with Auth and Firestore enabled
- A Stripe account
- A Resend account

### Setup

1. **Clone and install**

   ```bash
   git clone <repo-url>
   cd skeleton-app
   npm install
   ```

2. **Configure environment**

   ```bash
   cp .env.example .env.local
   ```

   Fill in all values in `.env.local`. You'll need:
   - Firebase client config (from Firebase Console > Project Settings > Web App)
   - Firebase Admin credentials (from Firebase Console > Project Settings > Service Accounts > Generate New Private Key)
   - Stripe keys (from Stripe Dashboard > Developers > API keys)
   - Stripe webhook secret (from Stripe Dashboard > Developers > Webhooks)
   - Resend API key (from Resend Dashboard)

3. **Configure your app**

   Edit `src/config.ts` to set your app name, domain, Stripe product/price IDs, and Resend email settings.

4. **Start Firebase emulators**

   ```bash
   npm run emulators
   ```

   This starts Auth (port 9099), Firestore (port 8080), and the Emulator UI (port 4000).

5. **Start the dev server** (in a separate terminal)

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/                    # Next.js App Router pages and API routes
    api/
      auth/               # Session cookie login/logout endpoints
      stripe/             # Checkout and billing portal endpoints
      webhook/stripe/     # Stripe webhook handler
      actions.ts          # Server actions for webhook processing
    dashboard/            # Protected dashboard page
    sign-in/              # Email/password + Google sign-in
    sign-up/              # Email/password + Google sign-up
    processing-page/      # Post-signup checkout flow
  components/             # UI components (landing page, shared)
  contexts/AuthContext.tsx # Firebase Auth provider + useAuth() hook
  config.ts               # App name, Stripe products, Resend settings
  libs/
    firebase.ts           # Firebase client SDK (Auth, Firestore)
    firebase-admin.ts     # Firebase Admin SDK (server-side)
    auth-server.ts        # getServerUser() for Server Components
    verify-api-auth.ts    # verifyApiAuth() for API Routes
    firestore.ts          # Firestore data access layer
    stripe.ts             # Stripe service helpers
    resend.ts             # Resend email service
  middleware.ts           # Route protection (cookie presence check)
```

## Auth Architecture

Authentication uses **httpOnly session cookies** — not client-readable tokens:

1. User signs in via Firebase Auth (client-side)
2. Client exchanges the ID token for a server-minted session cookie (`POST /api/auth/session-login`)
3. Server verifies the session cookie on every protected request (`adminAuth.verifySessionCookie`)

This means:
- **Middleware** can only check cookie *presence* (Edge runtime can't run Firebase Admin SDK)
- **Server Components** use `getServerUser()` for full verification with revocation check
- **API Routes** use `verifyApiAuth(req)` for the same
- **Client Components** use the `useAuth()` hook for UI state

## Stripe Integration

Checkout sessions are created server-side with the authenticated user's UID and email — the client never supplies identity. The `client_reference_id` field links Stripe sessions back to Firebase users in webhook handlers.

Configure your products in `src/config.ts` with Stripe price/product IDs.

### Webhook Events Handled

- `checkout.session.completed` — Creates/updates subscription in Firestore
- `customer.subscription.deleted` — Marks subscription inactive
- `invoice.paid` — Reactivates subscription

## Firestore Schema

| Collection | Doc ID | Key Fields |
|---|---|---|
| `subscriptions` | Firebase UID | `user_email`, `sub_status`, `sub_type`, `stripe_customer_id`, `sub_stripe_id` |
| `audiences` | auto-generated | `resend_id`, `name` |

All writes go through the Admin SDK (server-only). Security rules enforce read-only access for subscription owners and deny all client writes.

## Deployment

This project is configured for **Firebase App Hosting** via `apphosting.yaml`.

1. Create a Firebase project and enable Auth + Firestore
2. Run `firebase init apphosting` and connect your repo
3. Set secrets in Firebase Console (Stripe keys, Resend key)
4. Fill in the `env` values in `apphosting.yaml`
5. Push to trigger deployment

In production, the Admin SDK uses Application Default Credentials (ADC) automatically provided by Firebase App Hosting — no service account key needed.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run emulators` | Start Firebase emulators |

## License

Private — not for redistribution.
