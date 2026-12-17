# storefront

Customer-facing site for Larkfield Coffee: plan picker, checkout and account pages.

> Larkfield Coffee is a fictional company. This repo is part of a demo organization used to show how [Xerg](https://xerg.ai) builds a graph of what a team builds and runs.

## What it talks to

- **orders-api** for plans, subscriptions and order history (`NEXT_PUBLIC_API_URL`)
- **Stripe** Checkout for payments
- **Sentry** for errors, **PostHog** for product analytics
- Deployed on **Vercel**

## Run it

```bash
cp .env.example .env.local
npm install
npm run dev
```

Owned by the storefront team (see `.github/CODEOWNERS`).
