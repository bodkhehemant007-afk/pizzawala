import type { BusinessConfig } from '@/types/business';

/**
 * Single source of truth for Pizzawala & its family of brands.
 *
 * BEFORE SUBMITTING FOR WHATSAPP BUSINESS API / META VERIFICATION:
 * 1. Replace `contact.email` with an active email on your own verified domain.
 * 2. Update `hours.detail` with your exact opening time.
 * 3. Optionally fill in `legal.gstNumber` and `legal.fssaiNumber` (hidden when empty).
 * 4. Replace the platform URLs below with your exact Swiggy / Zomato / magicpin listing links.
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
        // Full alpha crop of 2480x1740 cliff_logo.png including mountain peaks, arc & "All Day Dining & Bar"
        crop: {
          widthPercent: '351.3%',
          offsetXPercent: '-48.6%',
          offsetYPercent: '-49.4%',
          frameAspectRatio: '706 / 904',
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
    // Highlights (6 best non-duplicate food + interior shots)
    {
      id: 'cheese-pull',
      src: '/post-2.webp',
      alt: 'Close-up cheese pull on wood-fired mushroom and black olive pizza',
      caption: 'Ultimate Cheese Pull',
      subtitle: 'Mushroom & Olive',
      category: 'food',
      featured: true,
    },
    {
      id: 'puff-dip',
      src: '/post-6.webp',
      alt: 'Hand dipping golden wood-fired puff into creamy orange sauce',
      caption: 'Puff',
      subtitle: 'Served with house dip',
      category: 'food',
      featured: true,
    },
    {
      id: 'starry-oven',
      src: '/restro-3.webp',
      alt: 'Hand-painted Starry Night themed wood-fired Pizzawala brick oven',
      caption: 'The Wood-Fired Oven',
      subtitle: 'Hand-painted centerpiece',
      category: 'interior',
      featured: true,
    },
    {
      id: 'oregano-finish',
      src: '/post-10.webp',
      alt: 'Sprinkling oregano seasoning over a fresh hot wood-fired pizza',
      caption: 'The Finishing Touch',
      subtitle: 'Fresh from 450°C+ oven',
      category: 'food',
      featured: true,
    },
    {
      id: 'bistro-counter',
      src: '/restro-2.webp',
      alt: 'Pizzawala interior showing wooden mezzanine, counter, and blue painted brick oven',
      caption: 'Inside Pizzawala',
      subtitle: 'Counter & Mezzanine',
      category: 'interior',
      featured: true,
    },
    {
      id: 'jalapeno-slice',
      src: '/post-4.webp',
      alt: 'Hot slice of jalapeño and mozzarella wood-fired pizza lifted from board',
      caption: 'Jalapeño Melt',
      subtitle: 'Golden bubbling crust',
      category: 'food',
      featured: true,
    },

    // Additional curated Food shots (visible under Food tab)
    {
      id: 'olive-board',
      src: '/post-1.webp',
      alt: 'Whole mushroom, pepper, and black olive wood-fired pizza on rustic wooden paddle',
      caption: 'Signature Wood-Fired',
      subtitle: 'Handcrafted dough',
      category: 'food',
    },
    {
      id: 'puff-board',
      src: '/post-5.webp',
      alt: 'Golden baked herb puff served on rustic wooden board with dip',
      caption: 'Garlic Herb Puff',
      subtitle: 'Baked fresh to order',
      category: 'food',
    },
    {
      id: 'classic-margherita-pull',
      src: '/pizzawal-3.webp',
      alt: 'Wood-fired olive and cheese pizza slice lifted hot from dark board',
      caption: 'Best Pizza in Town',
      subtitle: 'Signature wood-fired crust',
      category: 'food',
    },
    {
      id: 'whole-jalapeno',
      src: '/post-3.webp',
      alt: 'Whole jalapeño and onion cheese pizza resting on dark slate board',
      caption: 'Classic Veg Supreme',
      subtitle: 'Crisp charred edges',
      category: 'food',
    },
    {
      id: 'herb-basil-log',
      src: '/pizzawala-2.webp',
      alt: 'Fresh basil and mozzarella pizza served on rustic wood log slice',
      caption: 'Herb & Mozzarella',
      subtitle: 'Fresh basil finish',
      category: 'food',
    },
    {
      id: 'full-pull',
      src: '/post-9.webp',
      alt: 'Full wooden board pizza with dramatic molten cheese slice pull',
      caption: 'Wood-Fired Delight',
      subtitle: 'Hand-stretched crust',
      category: 'food',
    },

    // Additional Interior shots (visible under Interior tab)
    {
      id: 'neon-slice-wall',
      src: '/restro-1.webp',
      alt: 'Cozy seating with hand-painted pizza slice neon wall art and Pizzawala counter',
      caption: 'Neon Pizza Wall',
      subtitle: 'Casual dine-in corner',
      category: 'interior',
    },
    {
      id: 'terracotta-seating',
      src: '/pizzawala-1.webp',
      alt: 'Warm terracotta-walled seating area inside Pizzawala with ring light fixture',
      caption: 'Warm Seating',
      subtitle: 'Relaxed casual atmosphere',
      category: 'interior',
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
      logoSrc: '/zomato-logo.webp',
      logoAlt: 'Zomato logo',
    },
    {
      id: 'swiggy-2025',
      years: '2025',
      title: 'Swiggy Restaurant Awards',
      detail: 'Best in Pizza — PIZZAWALA.',
      logoSrc: '/swiggy-logo.webp',
      logoAlt: 'Swiggy logo',
    },
    {
      id: 'swiggy-green-dot-2024',
      years: '2024',
      title: 'Swiggy Green Dot Veg Awards',
      detail: '#1 Best in Veg Pizza — PIZZAWALA.',
      logoSrc: '/swiggy-logo.webp',
      logoAlt: 'Swiggy logo',
    },
    {
      id: 'divya-marathi-2022',
      years: '2022',
      title: 'Divya Marathi Business Excellence Award',
      detail: 'Honoured for Excellence in Young Entrepreneurship.',
    },
  ],

  legal: {
    unitName: 'Pizzawala & Bistro coins',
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
  ],

  lastPolicyUpdate: 'December 21, 2026',
};
