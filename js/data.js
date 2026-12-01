/* ==========================================================================
   Style By Ohenewah — Verified Brand Data, Catalog & Services
   ========================================================================== */

window.SBO_DATA = {
  brand: {
    name: 'Style By Ohenewah',
    monogram: '#SBO',
    tagline: 'True style never ends',
    bio: 'We make beautiful RTW clothings that represent contemporary modern women',
    phoneDisplay: '+233 50 025 0995',
    phoneLocal: '050 0250 995',
    whatsappNumber: '233500250995',
    email: 'linkohenewah@live.com',
    address: 'Akpaki Street, Dansoman-Accra, Ghana',
    gps: 'GA-537-3440',
    gcyeNote: 'Registered Member — Ghana Chamber of Young Entrepreneurs (GCYE)',
    socials: {
      tiktok: 'https://www.tiktok.com/@stylebyohenewah',
      instagram: 'https://www.instagram.com/stylebyohenewah/',
      facebook: 'https://web.facebook.com/styleby.ohenewah/'
    }
  },

  currencies: {
    GHS: { code: 'GHS', symbol: '₵', rate: 1, decimals: 0 },
    USD: { code: 'USD', symbol: '$', rate: 1 / 15.5, decimals: 2 },
    GBP: { code: 'GBP', symbol: '£', rate: 1 / 19.6, decimals: 2 }
  },

  heroSlides: [
    {
      id: 'slide-1',
      eyebrow: 'New Collection · Accra',
      title: 'True Style Never Ends',
      cta: 'Discover Ready-to-Wear',
      actionType: 'filter',
      actionTarget: 'Ready-to-Wear',
      image: 'images/hero-ivory.jpg',
      alt: 'Style By Ohenewah ivory peplum top with black bow tie and tailored wide-leg trousers'
    },
    {
      id: 'slide-2',
      eyebrow: 'Signature Prints · #SBO',
      title: 'Contemporary Ankara',
      cta: 'Shop The Print Edit',
      actionType: 'filter',
      actionTarget: 'Ankara Prints',
      image: 'images/hero-ankara.jpg',
      alt: 'Contemporary structured Ankara ruffled-halter dress against cream Accra plaster wall'
    },
    {
      id: 'slide-3',
      eyebrow: 'Bespoke & Made To Measure',
      title: 'The Dansoman Atelier',
      cta: 'Book A Consultation',
      actionType: 'modal',
      actionTarget: 'bespoke',
      image: 'images/hero-kente.jpg',
      alt: 'Sculptural one-shoulder Kente evening gown in deep burgundy and gold'
    }
  ],

  products: [
    {
      id: 'ohenewah-ivory-peplum',
      name: 'Ohenewah Ivory Peplum Set',
      category: 'Co-ords & Sets',
      tags: ['All', 'Ready-to-Wear', 'Co-ords & Sets', 'Best Seller'],
      priceGHS: 1250,
      image: 'images/prod-ivory-peplum.jpg',
      badge: 'New Collection',
      badgeType: 'default',
      fabric: 'Structured Cotton Poplin & Grosgrain Ribbon',
      leadTime: 'Ready to ship (24–48 hrs in Accra) · Custom fit 5–7 days',
      description: 'Featured in our New Collection editorial: a sculpted sleeveless ivory peplum blouse finished with a crisp black grosgrain bow tie, paired with fluid high-waisted wide-leg trousers.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    {
      id: 'akpaki-ankara-halter',
      name: 'Akpaki Ankara Halter Mini',
      category: 'Ankara Prints',
      tags: ['All', 'Ready-to-Wear', 'Ankara Prints', 'Best Seller'],
      priceGHS: 780,
      image: 'images/prod-ankara-halter.jpg',
      badge: 'Best Seller',
      badgeType: 'default',
      fabric: '100% Ghanaian Cotton Wax Print (Ankara)',
      leadTime: 'Ready to ship (24–48 hrs in Accra) · Worldwide DHL 4–6 days',
      description: 'Our viral contemporary Ankara favorite. Designed with a soft ruffled halter neckline, airy A-line silhouette, and crisp movement for warm Accra afternoons and weekend brunches.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    {
      id: 'adinkra-puff-midi',
      name: 'Adinkra Puff-Sleeve Midi',
      category: 'Ankara Prints',
      tags: ['All', 'Ready-to-Wear', 'Ankara Prints'],
      priceGHS: 1050,
      image: 'images/prod-ankara-peplum.jpg',
      badge: 'Made to Order',
      badgeType: 'bespoke',
      fabric: 'Premium Wax Print & Breathable Cotton Lining',
      leadTime: '5–7 working days tailored in Dansoman',
      description: 'Architectural puff sleeves meet a cinched peplum waist and tailored midi pencil skirt in rich burgundy, gold, and teal print—built for boardrooms, church, and evening receptions.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    {
      id: 'gold-coast-kente-gown',
      name: 'Gold Coast Sculptural Kente Gown',
      category: 'Kente & Occasion',
      tags: ['All', 'Kente & Occasion', 'Best Seller'],
      priceGHS: 3400,
      image: 'images/prod-kente-gown.jpg',
      badge: 'Bespoke',
      badgeType: 'bespoke',
      fabric: 'Handwoven Ghanaian Kente & Silk Satin Lining',
      leadTime: '10–14 working days (Made to Measure)',
      description: 'An asymmetrical one-shoulder silhouette crafted from handwoven burgundy, gold, and obsidian Kente. Tailored precisely to your measurements for engagements and red-carpet occasions.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    {
      id: 'heritage-woven-fugu',
      name: 'Heritage Woven Fugu Set',
      category: 'Co-ords & Sets',
      tags: ['All', 'Co-ords & Sets', 'Kente & Occasion'],
      priceGHS: 1650,
      image: 'images/prod-woven-fugu.jpg',
      badge: 'Atelier Edit',
      badgeType: 'bespoke',
      fabric: 'Handwoven Northern Ghanaian Cotton Strip Cloth',
      leadTime: '5–7 working days · Custom length available',
      description: 'Monochrome heritage meets sharp modern tailoring: a striped woven jacket paired with an effortless high-waisted wrap maxi skirt.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    {
      id: 'dansoman-gingham-maxi',
      name: 'Dansoman Gingham Maxi',
      category: 'Ready-to-Wear',
      tags: ['All', 'Ready-to-Wear'],
      priceGHS: 920,
      image: 'images/prod-gingham-maxi.jpg',
      badge: 'Everyday RTW',
      badgeType: 'default',
      fabric: 'Yarn-Dyed Burgundy Cotton Gingham',
      leadTime: 'Ready to ship (24–48 hrs in Accra)',
      description: 'A sweeping burgundy-and-ivory gingham maxi skirt cut for effortless comfort and poise—styled effortlessly with a crisp white shirt for day-to-dinner versatility.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    {
      id: 'accra-scarlet-ivory',
      name: 'Accra Scarlet & Ivory Set',
      category: 'Co-ords & Sets',
      tags: ['All', 'Ready-to-Wear', 'Co-ords & Sets', 'Best Seller'],
      priceGHS: 1180,
      image: 'images/prod-scarlet-ivory.jpg',
      badge: 'Best Seller',
      badgeType: 'default',
      fabric: 'Matte Crepe Silk & Tailored Suiting Twill',
      leadTime: 'Ready to ship · Petite & Tall lengths on request',
      description: 'Clean executive polish: a fluid deep-burgundy blouse anchored by sharply pleated ivory wide-leg trousers made for modern women on the move.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    },
    {
      id: 'ohenewah-wrap-capsule',
      name: 'Ohenewah Burgundy Wrap Dress',
      category: 'Seasonal Drops',
      tags: ['All', 'Ready-to-Wear', 'Seasonal Drops'],
      priceGHS: 850,
      image: 'images/prod-summer-floral.jpg',
      badge: 'Seasonal Drop',
      badgeType: 'default',
      fabric: 'Lightweight Breathable Linen-Cotton Blend',
      leadTime: 'Ready to ship (24–48 hrs in Accra)',
      description: 'From our Seasonal Capsule drop: a fluid burgundy-and-ivory geometric wrap dress engineered for sunlit Accra afternoons, effortless travel, and diaspora getaways.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
    }
  ],

  services: [
    {
      num: '01',
      title: 'Ready-to-Wear Clothing',
      desc: 'Contemporary, comfortable everyday dresses, skirts, and tailored co-ords stocked in sizes XS–3XL for fast Accra dispatch and international delivery.'
    },
    {
      num: '02',
      title: 'Bespoke',
      desc: 'One-of-a-kind ceremonial gowns, traditional Kente silhouettes, and statement occasion wear designed around your event and personality.'
    },
    {
      num: '03',
      title: 'Made to Measure',
      desc: 'Precision pattern-drafting tailored to your exact bust, waist, hip, and height measurements—available in-studio or remotely for diaspora clients.'
    },
    {
      num: '04',
      title: 'Made to Order',
      desc: 'Select pieces from our seasonal drops and archive silhouettes crafted fresh in your preferred fabric print and length.'
    },
    {
      num: '05',
      title: 'Style Consultation',
      desc: 'One-on-one guidance on silhouettes, fabric pairings, and event dressing—hosted at our Dansoman studio or via video call for UK, US, and Dubai clients.'
    },
    {
      num: '06',
      title: 'Personal Styling',
      desc: 'Curated wardrobe edits and head-to-toe occasion styling tailored to busy professionals, brides, and milestone celebrations.'
    }
  ],

  sizeChart: [
    { size: 'XS (UK 6)', bust: '32–33"', waist: '25–26"', hips: '35–36"' },
    { size: 'S (UK 8)', bust: '34–35"', waist: '27–28"', hips: '37–38"' },
    { size: 'M (UK 10)', bust: '36–37"', waist: '29–30"', hips: '39–40"' },
    { size: 'L (UK 12)', bust: '38–40"', waist: '31–33"', hips: '41–43"' },
    { size: 'XL (UK 14)', bust: '41–43"', waist: '34–36"', hips: '44–46"' },
    { size: '2XL (UK 16)', bust: '44–46"', waist: '37–39"', hips: '47–49"' },
    { size: '3XL (UK 18)', bust: '47–49"', waist: '40–42"', hips: '50–52"' }
  ]
};
