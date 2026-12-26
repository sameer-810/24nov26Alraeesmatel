// All 21 product categories from the AL RAEES brochure, in brochure order.
// The first photos of each product are cut from the brochure PDF by `npm run extract`
// (see scripts/crop-map.json); higher-numbered photos were supplied by the owner and
// added by hand, so `photos` counts both.

const IMAGE_DIR = '/images/extracted';

const SHEETS = {
  3: `${IMAGE_DIR}/page3-products-1.jpg`,
  4: `${IMAGE_DIR}/page4-products-2.jpg`,
  5: `${IMAGE_DIR}/page5-products-3.jpg`,
  6: `${IMAGE_DIR}/page6-products-4.jpg`,
  7: `${IMAGE_DIR}/page7-machines.jpg`,
  8: `${IMAGE_DIR}/page8-contact.jpg`,
};

export const categories = [
  'Ventilation',
  'Fabrication',
  'Cooking Equipment',
  'Food Service',
  'Storage & Handling',
  'Refrigeration',
  'Architectural',
  'Turnkey Projects',
];

const catalogue = [
  {
    slug: 'exhaust-hood',
    name: 'Exhaust Hood',
    category: 'Ventilation',
    page: 3,
    photos: 4,
    description:
      'Wall-mounted and island exhaust hoods in stainless steel with removable baffle filters, built to the size of your cooking line.',
  },
  {
    slug: 'washing-sinks',
    name: 'Washing Sinks',
    category: 'Fabrication',
    page: 3,
    photos: 4,
    description:
      'Single and double bowl sink units, sink cabinets with drawers and knee-operated hand wash basins for hygienic prep and wash areas.',
  },
  {
    slug: 'tables-over-shelf-base-cabinet',
    name: 'Tables, Over Shelf & Base Cabinet',
    category: 'Fabrication',
    page: 3,
    photos: 4,
    description:
      'Work tables with under shelves, pass-through counters with over shelves, and base cabinets with drawers or sliding doors.',
  },
  {
    slug: 'wall-shelf-wall-cabinet',
    name: 'Wall Shelf & Wall Cabinet',
    category: 'Storage & Handling',
    page: 3,
    photos: 14,
    description:
      'Solid and slatted wall shelves and wall-hung cabinets with sliding or hinged doors that keep storage off the worktop.',
  },
  {
    slug: 'cooking-range',
    name: 'Cooking Range',
    category: 'Cooking Equipment',
    page: 4,
    photos: 11,
    description:
      'Heavy-duty gas cooking ranges in two, three and four burner layouts, including Chinese ranges, on stainless steel frames with under shelves.',
  },
  {
    slug: 'parata-tawa-buffers',
    name: 'Parata Tawa & Buffers',
    category: 'Cooking Equipment',
    page: 4,
    photos: 4,
    description:
      'Gas-fired parata tawas and hot plates with thick cooking tops, available as fixed counters or on castors.',
  },
  {
    slug: 'shawarma-tandoor-griller',
    name: 'Shawarma, Tandoor & Griller',
    category: 'Cooking Equipment',
    page: 4,
    photos: 6,
    description:
      'Shawarma machines, stainless steel clad tandoors and rotisserie chicken grillers for restaurants and cafeterias.',
  },
  {
    slug: 'upright-shelves-cabinets',
    name: 'Upright Shelves & Upright Cabinets',
    category: 'Storage & Handling',
    page: 4,
    photos: 8,
    description:
      'Tall storage cabinets with sliding or hinged doors and four-tier solid or slatted shelving racks for dry stores and cold rooms.',
  },
  {
    slug: 'bain-marie',
    name: 'Bain Marie (Hot Food Storage)',
    category: 'Food Service',
    page: 5,
    photos: 5,
    description:
      'Hot food holding counters with gastronorm wells, in table-top, cabinet-base and overhead-lamp models for service lines and buffets.',
  },
  {
    slug: 'oven-service-trolleys',
    name: 'Oven Trolley & Service Trolleys',
    category: 'Storage & Handling',
    page: 5,
    photos: 4,
    description:
      'Tray rack trolleys for ovens, two and three tier service trolleys and platform trolleys on heavy-duty castors.',
  },
  {
    slug: 'floor-grating-grease-trap',
    name: 'Floor Grating & Grease Trap',
    category: 'Fabrication',
    page: 5,
    photos: 4,
    description:
      'Stainless steel floor drain channels with removable gratings, and grease traps sized for commercial kitchen drainage.',
  },
  {
    slug: 'bbq-unit',
    name: 'BBQ Unit',
    category: 'Cooking Equipment',
    page: 5,
    photos: 4,
    description:
      'Charcoal barbecue counters with built-in hoods, portable grills and mobile barbecue units for indoor and outdoor cooking.',
  },
  {
    slug: 'gas-mandi-pizza-oven',
    name: 'Gas Mandi & Pizza Oven',
    category: 'Cooking Equipment',
    page: 6,
    photos: 4,
    description:
      'Gas mandi ovens, deck ovens and pizza ovens on stainless steel stands for restaurants, bakeries and catering kitchens.',
  },
  {
    slug: 'bakery-items',
    name: 'Bakery Items',
    category: 'Food Service',
    page: 6,
    photos: 5,
    description:
      'Baking trays, perforated trays, bread tins, cake rings and moulds made for bakeries and pastry kitchens.',
  },
  {
    slug: 'banquet-trolley',
    name: 'Banquet Trolley',
    category: 'Food Service',
    page: 6,
    photos: 4,
    description:
      'Insulated and heated banquet trolleys that keep plated meals at serving temperature between the kitchen and the hall.',
  },
  {
    slug: 'work-top-chiller',
    name: 'Work Top Chiller',
    category: 'Refrigeration',
    page: 6,
    photos: 4,
    description:
      'Under-counter chillers with doors or drawers and a stainless steel worktop, plus refrigerated salad and buffet counters.',
  },
  {
    slug: 'upright-chiller-freezer',
    name: 'Upright Chiller & Freezer',
    category: 'Refrigeration',
    page: 7,
    photos: 5,
    description:
      'Single, double and four-door upright chillers and freezers, glass-door display chillers and back-bar coolers.',
  },
  {
    slug: 'glass-display-counters',
    name: 'Glass Display Counters, Chiller & Hot Warmer',
    category: 'Refrigeration',
    page: 7,
    photos: 4,
    description:
      'Chilled and heated glass display counters for cakes, pastries, juices and ready food, with straight or curved glass.',
  },
  {
    slug: 'wall-cladding-hand-railing',
    name: 'Wall Cladding, Hand Railing & Corner Work',
    category: 'Architectural',
    page: 7,
    photos: 8,
    description:
      'Stainless steel wall and lift cladding, staircase handrails, glass balustrades, corner guards, trims and chequered plate.',
  },
  {
    slug: 'ecological-ducting-work',
    name: 'Ecological & Ducting Work',
    category: 'Ventilation',
    page: 7,
    photos: 4,
    description:
      'Ecology units for kitchen exhaust filtration, with fabrication and installation of exhaust and fresh air ducting.',
  },
  {
    slug: 'mobile-truck-kitchen-setup',
    name: 'Mobile Truck & Kitchen Set Up',
    category: 'Turnkey Projects',
    page: 8,
    photos: 4,
    description:
      'Food trucks and trailers fitted out with complete stainless steel kitchens, and full kitchen set up for new outlets.',
  },
];

export const products = catalogue.map(({ photos, page, ...item }, index) => {
  const gallery = Array.from(
    { length: photos },
    (_, photo) => `${IMAGE_DIR}/${item.slug}-${photo + 1}.jpg`,
  );
  return {
    id: index + 1,
    ...item,
    image: gallery[0],
    gallery,
    brochurePage: page,
    brochureSheet: SHEETS[page],
  };
});

export const getProductBySlug = (slug) => products.find((product) => product.slug === slug);

export const getProductsByCategory = (category) =>
  products.filter((product) => product.category === category);

export default products;
