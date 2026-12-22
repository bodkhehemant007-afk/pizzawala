# Bistro by Pizzawala — Website

Clean, scalable React + TypeScript + Tailwind CSS frontend built for **Bistro by Pizzawala** (Chhatrapati Sambhajinagar), designed to meet **Meta Business Verification & WhatsApp Business API** website requirements while remaining easy to extend into a full restaurant website (menu, reservations, ordering, etc.).

## Folder Structure

```text
Bistro_Pizzawala/
├── public/                        # Empty for now — upload logo.png, favicon, etc. later
├── src/
│   ├── assets/                    # Local imported images, fonts, icons (future)
│   ├── components/
│   │   ├── common/                # Reusable UI primitives (BrandLogo, Container, InfoCard, ScrollToTop)
│   │   └── layout/                # App shell (Header, Footer, MainLayout)
│   ├── config/                    # Single source of truth for business info & navigation
│   │   ├── business.ts
│   │   └── navigation.ts
│   ├── features/                  # Feature modules (ready to scale: menu, cart, orders, etc.)
│   │   └── home/
│   │       └── components/
│   ├── hooks/                     # Custom React hooks (future)
│   ├── pages/                     # Route-level pages (Home, About, Contact, Privacy, Terms, 404)
│   ├── routes/                    # React Router setup
│   ├── services/                  # API / WhatsApp / external service clients (future)
│   ├── styles/                    # Global CSS & Tailwind theme tokens
│   ├── types/                     # Shared TypeScript interfaces
│   ├── utils/                     # Pure helper functions
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding Your Logo Later

The `public/` folder is intentionally kept empty. When you have your logo ready:

1. Place your logo file in `public/` (e.g., `public/logo.png`).
2. Open `src/config/business.ts` and change:
   ```ts
   logo: {
     enabled: true,
     src: '/logo.png',
     alt: 'Bistro by Pizzawala Logo',
   },
   ```
3. (Optional) Add `public/favicon.png` and link it in `index.html`.

## WhatsApp Business API / Meta Verification Checklist

Before submitting your website to Meta:

1. **Update `src/config/business.ts`**:
   - Replace `legal.entityName` with your exact registered legal entity name matching your **GST / Udyam / Incorporation** document.
   - Replace `contact.email` with an active business email on your own custom domain (e.g., `contact@yourdomain.com`).
   - Update `hours.detail` with your exact opening time.
   - Optionally fill in `legal.gstNumber` and `legal.fssaiNumber` (they stay hidden while empty).
   - Replace the Swiggy / Zomato / District / magicpin base URLs with your exact listing links.
2. **Deploy over HTTPS** on your own custom domain (e.g., Vercel, Netlify, or Cloudflare Pages). Note: configure SPA fallback rewrites so direct visits to `/privacy-policy`, `/terms`, `/contact`, and `/about` return `index.html` instead of a 404.
3. **Verify your domain** inside Meta Business Suite (**Brand Safety → Domains**) using DNS TXT record or the commented meta tag in `index.html`.
4. **Match everything exactly**: Business name, legal entity name, address, phone number (`+91 89830 07441`), and email must match across your website, Meta Business Portfolio, and uploaded legal documents.
