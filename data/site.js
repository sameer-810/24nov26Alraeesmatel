// Company details and brochure content that is not a product.

const IMAGE_DIR = '/images/extracted';

export const company = {
  name: 'AL RAEES Metal Utensils Manufacturing LLC',
  shortName: 'AL RAEES',
  tagline: 'Perfection To Durability',
  address: '9th Street, Um Ramool, Dubai - U.A.E (opposite Honda Service Center)',
  phones: ['+971 4 547 1982', '+971 50 585 3835', '+971 52 613 2716'],
  emails: ['alraees2021@gmail.com', 'info@alraeesmetal.com'],
  website: 'www.alraeesmetal.com',
  // Override with NEXT_PUBLIC_SITE_URL for a preview domain; canonical URLs, sitemap and OG tags use it.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alraeesmetal.com').replace(/\/$/, ''),
  brochure: '/Brochure_New-01_2.pdf',
  logo: `${IMAGE_DIR}/logo.jpg`,
  // Assumed to be on WhatsApp (UAE mobile). Change here if the owner uses another number.
  whatsapp: '971505853835',
  // Located by the landmark in the address. Replace with an exact pin link when the owner shares one.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Honda+Service+Center+Umm+Ramool+Dubai',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Honda%20Service%20Center%2C%20Umm%20Ramool%2C%20Dubai&z=15&output=embed',
};

export const phoneHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const whatsappHref = (text = 'Hello AL RAEES, I would like a quotation.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const about = [
  'AL RAEES Metal Manufacturing LLC is a Dubai based stainless steel and metal fabrication company that provides a broad spectrum of kitchen products to the restaurant and construction industry, located on 9th Street, Um Ramool, Dubai - U.A.E (opposite Honda Service Center).',
  'We are a customer oriented organization, maintaining exceptionally high quality standards, so that clients enjoy the benefits of unique and innovative design solutions that add value to their products and endeavors, besides cost saving.',
  'The company is backed by well qualified, highly experienced and dedicated staff, not to mention its unique creative design, good workmanship and impeccable record.',
  'Al Raees Metal offers contract services for designing, fabrication and installation of kitchens, staircase handrails, column cladding, architectural stainless steel and metal works, stainless steel and aluminum cladding, chiller manufacturing and maintenance. All products are designed and made to the same uncompromising high quality, both in terms of material used and workmanship.',
];

export const industries = [
  'Hotels',
  'Restaurant',
  'Bakeries',
  'Hospitality',
  'Villas',
  'Construction',
  'Architectural',
  'Supermarket',
];

export const machines = [
  { name: 'Fiber Laser Cutting Machine', image: `${IMAGE_DIR}/machine-fiber-laser-cutting.jpg` },
  { name: 'Hydraulic Shearing Machine', image: `${IMAGE_DIR}/machine-hydraulic-shearing.jpg` },
  { name: 'Hydraulic Press Brake', image: `${IMAGE_DIR}/machine-press-brake.jpg` },
  { name: 'Laser Welding Machine', image: `${IMAGE_DIR}/machine-laser-welding.jpg` },
  { name: 'Corner Notching Machine', image: `${IMAGE_DIR}/machine-corner-notching.jpg` },
  { name: 'Plate Rolling Machine', image: `${IMAGE_DIR}/machine-plate-rolling.jpg` },
  { name: 'Pillar Drill', image: `${IMAGE_DIR}/machine-pillar-drill.jpg` },
];

export const images = {
  hero: `${IMAGE_DIR}/hero-kitchen.jpg`,
  about: `${IMAGE_DIR}/about-laser-cutting.jpg`,
  heroKitchenRange: `${IMAGE_DIR}/hero-kitchen-range.jpg`,
  heroEscalator: `${IMAGE_DIR}/hero-escalator-cladding.jpg`,
  heroLift: `${IMAGE_DIR}/hero-lift-cladding.jpg`,
  factory: [
    `${IMAGE_DIR}/factory-shearing.jpg`,
    `${IMAGE_DIR}/factory-bending.jpg`,
    `${IMAGE_DIR}/factory-welding.jpg`,
    `${IMAGE_DIR}/factory-grinding.jpg`,
  ],
  locationQr: `${IMAGE_DIR}/location-qr.jpg`,
  pages: [
    `${IMAGE_DIR}/page1-hero.jpg`,
    `${IMAGE_DIR}/page2-factory.jpg`,
    `${IMAGE_DIR}/page3-products-1.jpg`,
    `${IMAGE_DIR}/page4-products-2.jpg`,
    `${IMAGE_DIR}/page5-products-3.jpg`,
    `${IMAGE_DIR}/page6-products-4.jpg`,
    `${IMAGE_DIR}/page7-machines.jpg`,
    `${IMAGE_DIR}/page8-contact.jpg`,
  ],
};

export const navLinks = [
  { label: 'Home', href: '/#top' },
  { label: 'About', href: '/#about' },
  { label: 'Process', href: '/#process' },
  { label: 'Products', href: '/#products' },
  { label: 'Machinery', href: '/#machinery' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
];
