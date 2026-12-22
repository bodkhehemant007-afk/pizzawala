import type { BusinessConfig } from '@/types/business';

/**
 * Single source of truth for all Bistro by Pizzawala details.
 *
 * BEFORE SUBMITTING FOR WHATSAPP BUSINESS API / META VERIFICATION:
 * 1. Replace `legal.entityName` with your exact registered legal name (GST / Udyam / LLP / Pvt Ltd).
 * 2. Replace `contact.email` with an active email on your own verified domain.
 * 3. Update `hours.detail` with your exact opening time.
 * 4. Optionally fill in `legal.gstNumber` and `legal.fssaiNumber` (hidden when empty).
 * 5. Upload your logo to `public/logo.png` and set `logo.enabled` to `true`.
 * 6. Replace the platform URLs below with your exact Swiggy / Zomato / District / magicpin listing links.
 */
export const businessConfig: BusinessConfig = {
  brandName: 'Bistro by Pizzawala',
  tagline: 'Wood-Fired Pizzas & Casual Bistro',
  description:
    'Casual bistro with a pleasant atmosphere serving wood-fired pizzas and diverse menu options.',
  category: 'Bistro & Restaurant',
  priceRange: '₹200–400 per person',

  logo: {
    // Keep `false` while `public/` is empty so the site shows a clean brand mark with zero 404s.
    // Once you add `public/logo.png`, flip this to `true`.
    enabled: false,
    src: '/logo.png',
    alt: 'Bistro by Pizzawala Logo',
  },

  legal: {
    entityName: '[Your Registered Legal Entity Name]',
    copyrightYear: 2026,
    gstNumber: '',
    fssaiNumber: '',
  },

  contact: {
    phoneDisplay: '+91 89830 07441',
    phoneHref: 'tel:+918983007441',
    whatsappNumber: '918983007441',
    email: 'contact@bistrobypizzawala.com',
  },

  address: {
    line1: 'Plot No. G, 13, MGM Rd',
    area: 'Town Centre, Cidco',
    city: 'Chhatrapati Sambhajinagar',
    state: 'Maharashtra',
    postalCode: '431003',
    country: 'India',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bistro+by+Pizzawala+Plot+No+G+13+MGM+Rd+Town+Centre+Cidco+Chhatrapati+Sambhajinagar+Maharashtra+431003',
  },

  hours: {
    summary: 'Open Daily · Closes 12:00 AM',
    detail: 'Monday – Sunday · Closes 12:00 AM (update opening time in src/config/business.ts)',
  },

  serviceOptions: ['Dine-in', 'Outdoor seating', 'Vegetarian options', 'Delivery & Takeaway'],

  specialties: ['Wood-Fired Pizzas', 'Butter Chicken Pizza', 'Pasta', 'Sizzlers'],

  ratings: [
    {
      platform: 'Google',
      score: '4.5/5',
      countLabel: '1,209 reviews',
      url: 'https://www.google.com/maps/search/?api=1&query=Bistro+by+Pizzawala+Chhatrapati+Sambhajinagar',
    },
    {
      platform: 'Swiggy',
      score: '3.9/5',
      countLabel: '3,000 reviews',
      url: 'https://www.swiggy.com',
    },
    {
      platform: 'Zomato',
      score: '3.8/5',
      countLabel: '38 votes',
      url: 'https://www.zomato.com',
    },
    {
      platform: 'magicpin',
      score: '3.8/5',
      countLabel: '3,817 votes',
      url: 'https://magicpin.in',
    },
  ],

  platforms: [
    {
      name: 'Swiggy',
      description: 'Online ordering & reservations',
      url: 'https://www.swiggy.com',
    },
    {
      name: 'Zomato',
      description: 'Menu, delivery & dining bookings',
      url: 'https://www.zomato.com',
    },
    {
      name: 'District',
      description: 'Table reservations & dining',
      url: 'https://www.district.in',
    },
  ],

  lastPolicyUpdate: 'December 21, 2026',
};
