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
  tagline: 'Authentic Wood-Fired Pizza',
  heroHeadline: 'Where Every Slice Tells a Story.',
  heroDescription:
    'Experience the art of authentic wood-fired pizza, handcrafted with fresh ingredients, rich flavours and passion.',
  heroMotto: 'Freshly Baked. Perfectly Crafted. Unforgettably Delicious.',
  description:
    'Experience the magic of handcrafted artisan pizzas, baked at 450°C+ for the perfect crust, irresistible flavours and a signature smoky finish. Indulge in our crazy, wood-fired sandwiches, crafted to surprise your taste buds, and pair it all with beautifully brewed coffee. At PIZZAWALA, every bite is an expression of culinary artistry, passion and unforgettable indulgence.',
  category: 'Wood-Fired Pizza & Hospitality',
  priceRange: '₹200–400 per person',
  heroBackgroundSrc: '/hero-bg.webp',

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
      category: 'Global Flavours · Signature Experiences',
      description:
        'A world of authentic wood-fired pizzas, exquisite Italian, Continental & Chinese cuisine, paired with crazy signature drinks. Where global flavours meet extraordinary experiences!',
      phoneDisplay: '+91 89830 07441',
      phoneHref: 'tel:+918983007441',
      surfaceClass: 'bg-brand-cream',
      logo: {
        enabled: true,
        src: '/bistro_transparent.png',
        alt: 'Bistro by Pizzawala Logo',
      },
    },
    {
      id: 'cliff',
      name: 'Cliff All Day Dining & Bar',
      category: 'Dining and Bar Experience',
      description:
        'From irresistible culinary creations to an inviting ambience and vibrant bar experience, Cliff brings together everything that makes an evening truly special.',
      phoneDisplay: '+91 91729 09111',
      phoneHref: 'tel:+919172909111',
      surfaceClass: 'bg-white',
      logo: {
        enabled: true,
        src: '/cliff_logo.png',
        alt: 'Cliff All Day Dining & Bar Logo',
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
      category: 'The Finest Kebab & Grilling Experience',
      description:
        'A celebration of authentic flavours, rich marinades, aromatic spices and perfectly grilled delicacies. Crafted with passion and served with perfection, every kebab offers an irresistible blend of smoky goodness, exquisite taste and culinary indulgence. A true destination for those who appreciate the finer art of dining.',
      phoneDisplay: '+91 80555 66544',
      phoneHref: 'tel:+918055566544',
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
      caption: 'Warm Seating',
      subtitle: 'Relaxed casual atmosphere',
    },
  ],

  recognitions: [
    {
      id: 'best-in-pizza-streak',
      years: '2024 · 2025 · 2026',
      title: 'Best in Pizza',
      detail: 'Recognized three consecutive years for standout wood-fired pizzas.',
      featured: true,
    },
    {
      id: 'restaurant-guru',
      years: '2025 · 2026',
      title: 'Restaurant Guru – Best in Pizza',
      detail: 'Best in Pizza — Recommended dining favourite based on verified guest reviews.',
      featured: true,
    },
    {
      id: 'zomato-2026',
      years: '2026',
      title: 'Zomato Restaurant Awards',
      detail: 'Top Partner in Pizza — PIZZAWALA, Chhatrapati Sambhajinagar.',
    },
    {
      id: 'swiggy-2025',
      years: '2025',
      title: 'Swiggy Restaurant Awards',
      detail: 'Best in Pizza — PIZZAWALA.',
    },
    {
      id: 'swiggy-green-dot-2024',
      years: '2024',
      title: 'Swiggy Green Dot Veg Awards',
      detail: '#1 Best in Veg Pizza — PIZZAWALA.',
    },
    {
      id: 'divya-marathi-2022',
      years: '2022',
      title: 'Divya Marathi Business Excellence Award',
      detail: 'Honoured for Excellence in Young Entrepreneurship.',
    },
  ],

  legal: {
    entityName: 'Hemant Sadashiv Bodkhe',
    copyrightYear: 2026,
    gstNumber: '',
    fssaiNumber: '',
  },

  contact: {
    phoneDisplay: '+91 85300 17441',
    phoneHref: 'tel:+918530017441',
    whatsappNumber: '918530017441',
    email: 'bistrobypizzawala@gmail.com',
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
    summary: 'Open Daily · 11:00 AM – 12:00 AM',
    detail: 'Monday – Sunday · 11:00 AM – 12:00 AM',
  },

  serviceOptions: [
    'Dine-in',
    'Outdoor seating',
    'Vegetarian options',
    'Delivery & Takeaway',
    'Pizza catering',
  ],

  ratings: [
    {
      platform: 'Google',
      score: '4.5/5',
      countLabel: '1,209 reviews',
      url: 'https://maps.app.goo.gl/8SvVTAycvBpatcqE6',
    },
    {
      platform: 'Swiggy',
      score: '4.3/5',
      countLabel: '',
      url: 'https://www.swiggy.com',
    },
    {
      platform: 'Zomato',
      score: '4.5/5',
      countLabel: '',
      url: 'https://www.zomato.com',
    },
    {
      platform: 'magicpin',
      score: '4.1/5',
      countLabel: '',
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
