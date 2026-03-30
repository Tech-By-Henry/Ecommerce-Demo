# Food Ecommerce Demo

A polished frontend-only food ecommerce demo built with React, Vite, React Router, Tailwind CSS, and localStorage persistence.

## Includes

- Customer storefront
- Product browsing and cart flow
- Checkout and payment demo flow
- Order success and order tracking
- Admin login and dashboard
- Product management
- Order management
- Customer summaries
- Store settings synced into the storefront

## Tech Stack

- React
- Vite
- React Router
- Tailwind CSS
- localStorage

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Vercel Deployment

This project is ready for Vercel.

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

The included `vercel.json` rewrites all routes to `index.html` so customer and admin React Router routes work correctly on refresh.

## Main Routes

### Storefront

- `/`
- `/menu`
- `/product/:id`
- `/cart`
- `/checkout`
- `/payment`
- `/order-success/:orderId`
- `/orders`
- `/orders/:orderId`

### Admin

- `/admin/login`
- `/admin`
- `/admin/products`
- `/admin/products/new`
- `/admin/products/:id/edit`
- `/admin/orders`
- `/admin/orders/:id`
- `/admin/customers`
- `/admin/settings`

