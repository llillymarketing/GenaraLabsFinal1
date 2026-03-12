# Genara Labs

Research-grade peptide supplier website built with Vite + React + Tailwind CSS.

## Tech Stack

- **React 18** with React Router v6
- **Vite 5** build tool
- **Tailwind CSS 3** with Typography plugin
- **Framer Motion** for animations
- **TanStack Query** for data fetching
- **Sonner** for toast notifications

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output is in the `dist/` directory.

## Deploy on Vercel

Connect the repository to Vercel. It will auto-detect Vite and use:
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## WooCommerce Integration

The data layer is isolated in `src/api/base44Client.js`. Replace the stub methods with WooCommerce REST API calls to connect live product/order data without changing any UI components.

## Pages

| Route | Component |
|-------|-----------|
| `/` | Home |
| `/products` | Products |
| `/product-detail?id=` | ProductDetail |
| `/about` | About |
| `/contact` | Contact |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/order-confirmation` | OrderConfirmation |
| `/terms` | Terms |
| `/privacy` | Privacy |
| `/disclaimer` | Disclaimer |
| `/shipping-policy` | ShippingPolicy |
| `/refund-policy` | RefundPolicy |

## License

All rights reserved. Genara Labs.