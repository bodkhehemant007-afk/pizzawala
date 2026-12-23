import type { BusinessConfig } from '@/types/business';

/**
 * Single source of truth for Pizzawala & its family of brands.
 *
 * BEFORE SUBMITTING FOR WHATSAPP BUSINESS API / META VERIFICATION:
 * 1. Replace `contact.email` with an active email on your own verified domain.
 * 2. Update `hours.detail` with your exact opening time.
 * 3. Optionally fill in `legal.gstNumber` and `legal.fssaiNumber` (hidden when empty).
 * 4. Replace the platform URLs below with your exact Swiggy / Zomato / District / magicpin listing links.
 */
export const businessConfig: BusinessConfig = {
  brandName: 'Pizzawala',
  flagshipBrandName: 'Bistro by Pizzawala',
  tagline: 'Wood Fired Pizza',
  description:
    'Casual bistro with a pleasant atmosphere serving wood-fired pizzas and diverse menu options.',
  category: 'Wood-Fired Pizza & Hospitality',
  priceRange: '₹200–400 per person',
  heroBackgroundSrc: '/hero-pizza.webp',

  logo: {
    enabled: true,
    src: '/pizzawala.png',
    alt: 'Pizzawala Wood Fired Pizza Logo',
    // Non-destructive crop for transparent padding inside 828x821 pizzawala.png (visible mark: ~756x348)
    crop: {
      widthPercent: '106.2%',
      offsetXPercent: '-50%',
      offsetYPercent: '-48.2%',
      frameAspectRatio: '780 / 372',
    },
  },

  sisterBrands: [
    {
      id: 'bistro-by-pizzawala',
      name: 'Bistro by Pizzawala',
      category: 'Wood-Fired Bistro',
      description:
        'Casual bistro serving wood-fired pizzas, butter chicken pizza, pasta, and sizzlers.',
      surfaceClass: 'bg-brand-cream',
      logo: {
        enabled: true,
        src: '/bistro_transparent.png',
        alt: 'Bistro by Pizzawala Logo',
      },
    },
    {
      id: 'cliff',
      name: 'Cliff',
      category: 'Hospitality & Dining',
      description: 'Signature café and dining concept crafted for relaxed gatherings.',
      surfaceClass: 'bg-white',
      logo: {
        enabled: true,
        src: '/cliff_logo.png',
        alt: 'Cliff Logo',
        // Exact crop to the 580x580 orange circle centered inside 2480x1740 cliff_logo.png
        crop: {
          widthPercent: '427.6%',
          offsetXPercent: '-49.9%',
          offsetYPercent: '-49.5%',
          frameAspectRatio: '1 / 1',
          rounded: 'full',
        },
      },
    },
    {
      id: 'ohh-kebabs',
      name: 'OHH! Kebabs',
      category: 'Kebabs & Grills',
      description: 'Bold, flame-grilled kebabs and comforting spice-forward plates.',
      surfaceClass: 'bg-neutral-50',
      logo: {
        enabled: true,
        src: '/Ohh_kebabs.png',
        alt: 'OHH! Kebabs Logo',
      },
    },
  ],

  gallery: [
    {
      id: 'slice-pull',
      src: '/pizzawal-3.webp',
      alt: 'Wood-fired pizza slice lifted hot from the board at Pizzawala',
      caption: 'Fresh From the Oven',
      subtitle: 'Signature wood-fired crust',
    },
    {
      id: 'margherita-board',
      src: '/pizzawala-2.webp',
      alt: 'Handcrafted basil and cheese wood-fired pizza on rustic wooden board',
      caption: 'Herb & Mozzarella',
      subtitle: 'Served on rustic wood',
    },
    {
      id: 'olive-corn',
      src: '/pizzawala-4.webp',
      alt: 'Cheesy pizza topped with black olives, sweet corn, and bell peppers',
      caption: 'Classic Veg Supreme',
      subtitle: 'Olives, corn & peppers',
    },
    {
      id: 'jalapeno-olive',
      src: '/pizzawala-3.webp',
      alt: 'Top-down view of jalapeño and black olive wood-fired pizza with condiments',
      caption: 'Jalapeño & Olive',
      subtitle: 'Loaded golden cheese',
    },
    {
      id: 'interior-space',
      src: '/pizzawala-1.webp',
      alt: 'Cozy terracotta-walled dine-in seating area inside Bistro by Pizzawala',
      caption: 'Warm Bistro Seating',
      subtitle: 'Relaxed casual atmosphere',
    },
  ],

  legal: {
    entityName: 'Hemant Sadashiv Bodkhe',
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
    line1: 'Pizzawala, Shop No. 5, Adinath Presidio, Near Renuka Gas Agency',
    area: 'Ulkanagari',
    city: 'Chhatrapati Sambhajinagar',
    state: 'Maharashtra',
    postalCode: '431009',
    country: 'India',
    googleMapsUrl: 'https://maps.app.goo.gl/8SvVTAycvBpatcqE6',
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
      url: 'https://maps.app.goo.gl/8SvVTAycvBpatcqE6',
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
