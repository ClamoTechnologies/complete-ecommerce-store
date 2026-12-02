# E-commerce Store and Admin Dashboard

A full-stack e-commerce project with a multi-store admin dashboard and a customer-facing storefront. The apps use Next.js, TypeScript, PostgreSQL, Prisma, Clerk, Cloudinary, and Stripe.

## Project structure

- `ecommerce-admin/` — admin dashboard, API, and Prisma schema. Runs on port 3000.
- `ecommerce-store/` — customer storefront. Runs on port 3001.
- `assets/demo/` — screenshots of the interfaces.
- `architectural-decision-log.md` — detailed development notes. Review its authorship and references before redistributing it.

## Requirements

- Node.js and npm
- A PostgreSQL database
- Clerk, Cloudinary, and Stripe accounts for the corresponding integrations

## Local setup

### 1. Configure the admin app

Create `ecommerce-admin/.env`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
DATABASE_URL=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
STRIPE_API_KEY=
FRONTEND_STORE_URL=http://localhost:3001
STRIPE_WEBHOOK_SECRET=
```

Install dependencies and prepare the database:

```bash
cd ecommerce-admin
npm install
npx prisma generate
npx prisma db push
```

Start the admin app with `npm run dev` (port 3000).

### 2. Configure the storefront

Create `ecommerce-store/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/YOUR_STORE_ID
BILLBOARD_ID=YOUR_BILLBOARD_ID
```

Install dependencies and start the storefront in another terminal:

```bash
cd ecommerce-store
npm install
npm run dev
```

The storefront runs on port 3001. Create a store and its products, categories, and billboard in the admin app, then set the matching IDs and API URL in the storefront environment file.

### 3. Payments

Set up a Stripe webhook pointing to `/api/webhook` on the admin app and put its signing secret in `STRIPE_WEBHOOK_SECRET`. Use Stripe test credentials for local development.

## Features

- Multi-store administration for products, categories, colors, sizes, and billboards
- Product filtering, featured products, cart, and checkout
- Store sales, revenue, and inventory views
- Clerk authentication, Cloudinary image uploads, and Stripe payments

## Screenshots

See [`assets/demo/`](assets/demo/) for interface screenshots.

## Project and third-party rights

Before publishing, confirm you have permission to publish the project code, screenshots, and development notes. Review licenses and attribution requirements for copied components and assets, and add the appropriate license and notices for this repository. Dependency licenses are separate from the project license.
