# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev          # Start Next.js dev server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint via Next.js
npm run emulators    # Start Firebase emulators (Auth:9099, Firestore:8080, UI:4000)
```

Local development requires Firebase emulators running alongside the dev server. No test framework is configured.

## Architecture

Next.js 15 App Router SaaS skeleton using Firebase Auth, Firestore, Stripe, and Resend. Intended as a base for service marketplace / appointment booking platforms.

### Auth Flow (httpOnly Session Cookies)

Client signs in via Firebase Auth (email/password or Google) → gets ID token → POSTs to `/api/auth/session-login` → server mints a 5-day httpOnly `__session` cookie via `adminAuth.createSessionCookie()`. Sign-out clears the cookie via `/api/auth/session-logout`.

- **Middleware** (`src/middleware.ts`): Checks `__session` cookie presence on protected routes; redirects to `/sign-in` if missing. Cannot verify the token (Edge runtime limitation).
- **Server Components**: Call `getServerUser()` from `src/libs/auth-server.ts` which runs `adminAuth.verifySessionCookie(cookie, true)` with revocation check.
- **API Routes**: Call `verifyApiAuth(req)` from `src/libs/verify-api-auth.ts` (same verification, reads from request cookies).
- **Client Components**: Use `useAuth()` hook from `src/contexts/AuthContext.tsx` which wraps `onAuthStateChanged`.

### Data Layer (Firestore)

All Firestore access is server-side via Admin SDK through `src/libs/firestore.ts`. Two collections:

- `subscriptions/{userId}` — doc ID is Firebase UID. Fields use snake_case (`sub_status`, `stripe_customer_id`, `sub_stripe_id`).
- `audiences/{auto-id}` — Resend audience tracking, server-only.

Security rules (`firestore.rules`): subscriptions readable only by owner, no client writes, audiences server-only.

### Stripe Integration

- **Checkout** (`/api/stripe/create-checkout`): Authenticated route. Derives uid/email from session cookie (not client-supplied). Sets `client_reference_id` to Firebase UID for webhook identity resolution. Returns `checkoutUrl` — client redirects via `window.location.href` (no Stripe client SDK needed for checkout).
- **Webhooks** (`/api/webhook/stripe` → `src/app/api/actions.ts`): Handles `checkout.session.completed`, `customer.subscription.deleted`, `invoice.paid`. Uses `client_reference_id` as primary user lookup, falls back to `adminAuth.getUserByEmail()`.
- **Products**: Defined in `src/config.ts` under `stripe.products[]` with `priceId`, `productId`, `type` ('subscription' | 'one-time').
- **Portal**: `/api/stripe/create-portal` creates a Stripe billing portal session.

### Firebase Admin SDK

`src/libs/firebase-admin.ts`: Uses Application Default Credentials (ADC) in production (Firebase App Hosting provides this). Falls back to explicit credentials via `FIREBASE_PRIVATE_KEY` env var for local dev.

### Firebase Client SDK

`src/libs/firebase.ts`: Provides fallback dummy values for build-time initialization (Next.js prerenders pages). Connects to emulators in dev mode (client-side only).

## Design System

Color tokens are defined in `tailwind.config.ts` — never use hardcoded hex values in components. Design context lives in `.impeccable.md`.

### Color Tokens

| Token | Value | Usage |
|---|---|---|
| `primary` | `#006FEE` | CTAs, links, active states |
| `success` | `#1AAB12` | Verified badges, positive indicators, pricing "best deal" |
| `error` | `#EA2222` | Errors, destructive actions |
| `accent` | `#1364FF` | Feature highlights, accordion open state, slider |
| `muted` | `#5C5A56` | Secondary text (warm gray, WCAG AA compliant) |
| `muted-dark` | `#A3A09B` | Secondary text in dark mode |
| `warm-50` | `#FFFBF5` | Alternating section backgrounds (cream tint) |
| `dark-bg` | `#0C0F18` | Dark mode page background |
| `dark-card` | `#1C2030` | Dark mode card surfaces |

### Conventions

- All colors via Tailwind tokens: `text-muted`, `bg-primary`, `border-success` — not `text-[#hex]`
- Dark mode: class-based (`dark:` prefix), use `dark:text-muted-dark`, `dark:bg-dark-bg`, etc.
- Warm backgrounds: alternate `bg-white` and `bg-warm-50` between sections for visual rhythm
- Hover animations: `hover:scale-[1.05] transition-transform duration-300` for cards, `hover:scale-[1.02]` for form buttons
- Interactive elements: always include `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`

### Accessibility

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<button>` (not `<div onClick>`)
- ARIA: `aria-label` on icon-only buttons, `role="alert"` on error messages, `role="dialog"` on modals
- Form labels: always bind with `htmlFor`/`id`
- Decorative images: `alt=""` or `aria-hidden="true"`
- Firebase errors: use `getAuthErrorMessage()` from `src/helpers/auth-errors.ts` — never expose raw Firebase error codes

## Key Conventions

- Path alias: `@/*` maps to `./src/*`
- Firestore fields: snake_case (`user_email`, `sub_status`, `stripe_customer_id`)
- TypeScript: `strict: false`, no unused vars enforcement
- ESLint: relaxed (no-explicit-any off, exhaustive-deps off, img-element off), ignored during builds
- Email: Resend with React Email templates (`src/libs/resend.ts`)
- Protected API route pattern: `const decodedToken = await verifyApiAuth(req); if (!decodedToken) return 401`
- Server vs Client components: only add `'use client'` to components that use hooks or browser APIs. Hero and Footer are server components; nav-links has its own `'use client'` directive.
