export type ProductCategory =
  | 'bed-linen'
  | 'bath'
  | 'amenities'
  | 'apparel'
  | 'healthcare';

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subcategory: string;
  gsm?: number;
  material: string;
  sizes: string[];
  features: string[];
  finish: string;
  care: string;
  tagline: string;
  image: string;
  gallery: string[];
  description: string;
};

export type CategoryMeta = {
  slug: ProductCategory;
  name: string;
  short: string;
  blurb: string;
  image: string;
};

/**
 * Curated Unsplash imagery — crisp white linens, towels, bedding, spa interiors.
 * All served through the Unsplash CDN and rendered with next/image.
 */
const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Pools of white / neutral hospitality imagery, grouped by theme.
const BED = [
  'photo-1522771739844-6a9f6d5f14af',
  'photo-1505693416388-ac5ce068fe85',
  'photo-1611892440504-42a792e24d32',
  'photo-1616594039964-ae9021a400a0',
  'photo-1560185007-cde436f6a4d0',
  'photo-1631049307264-da0ec9d70304',
  'photo-1595526114035-0d45ed16cfbf',
  'photo-1560448204-e02f11c3d0e2',
];

const BATH = [
  'photo-1584100936595-c0654b55a2e6',
  'photo-1616627561950-9f746e330187',
  'photo-1556909212-d5b604d0c90d',
  'photo-1620641788421-7a1c342ea42e',
  'photo-1600607687920-4e2a09cf159d',
  'photo-1552321554-5fefe8c9ef14',
  'photo-1507652313519-d4e9174996dd',
  'photo-1584622650111-993a426fbf0a',
];

const AMENITY = [
  'photo-1600369671236-e74521d4b6ad',
  'photo-1608248543803-ba4f8c70ae0b',
  'photo-1522338242992-e1a54906a8da',
  'photo-1570194065650-d99fb4bedf0a',
  'photo-1585232004423-244e0e6904e3',
  'photo-1583947215259-38e31be8751f',
];

const APPAREL = [
  'photo-1521572163474-6864f9cf17ab',
  'photo-1489987707025-afc232f7f3e2',
  'photo-1556905055-8f358a7a47b2',
  'photo-1618354691373-d851c5c3a990',
  'photo-1594938298603-c8148c4dae35',
  'photo-1503341504253-dff4815485f1',
];

const HEALTH = [
  'photo-1587351021759-3e566b6af7cc',
  'photo-1516549655169-df83a0774514',
  'photo-1538108149393-fbbd81895907',
  'photo-1519494026892-80bbd2d6fd0d',
  'photo-1631217868264-e5b90bb7e133',
  'photo-1583324113626-70df0f4deaab',
];

const pick = (pool: string[], seed: number, count = 4) => {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    out.push(img(pool[(seed + i) % pool.length]));
  }
  return out;
};

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'bed-linen',
    name: 'Bed Linen',
    short: 'Bed Linen',
    blurb:
      'Sateen and percale sheeting, duvet covers, pillowcases and protectors — pure white, woven for the industrial laundry cycle.',
    image: img(BED[0], 1400),
  },
  {
    slug: 'bath',
    name: 'Bath',
    short: 'Bath Towels',
    blurb:
      'Bath sheets to face towels in dense Pakistani cotton, 450–1120 GSM. Deep pile, fast drying, pure white throughout.',
    image: img(BATH[0], 1400),
  },
  {
    slug: 'amenities',
    name: 'Amenities',
    short: 'Amenities',
    blurb:
      'The finishing touches — slippers, laundry bags, vanity kits and guest essentials that complete the room.',
    image: img(AMENITY[0], 1400),
  },
  {
    slug: 'apparel',
    name: 'Apparel',
    short: 'Apparel',
    blurb:
      'Housekeeping, F&B, culinary and spa uniforms tailored for the demands of a working property.',
    image: img(APPAREL[0], 1400),
  },
  {
    slug: 'healthcare',
    name: 'Healthcare Textiles',
    short: 'Healthcare',
    blurb:
      'Patient gowns, surgical drapes, scrubs and hospital linen produced to clinical hygiene standards.',
    image: img(HEALTH[0], 1400),
  },
];

export const categoryMap: Record<ProductCategory, CategoryMeta> =
  CATEGORIES.reduce(
    (acc, c) => ({ ...acc, [c.slug]: c }),
    {} as Record<ProductCategory, CategoryMeta>
  );

export const products: Product[] = [
  // ───────────────────────── BED LINEN ─────────────────────────
  {
    id: 'bl-01',
    slug: 'hotel-bedsheet-sateen-300tc',
    name: 'Hotel Bedsheet — Sateen 300TC',
    category: 'bed-linen',
    subcategory: 'Sheeting',
    material: '100% Cotton Sateen',
    gsm: 140,
    sizes: ['Single', 'Queen', 'King'],
    finish: 'Pure white, 300 thread count, silken sateen weave',
    care: 'Industrial wash up to 90°C. Tumble dry low. No bleach required.',
    features: [
      '300 thread count sateen for a smooth, cool hand',
      'Reinforced hems for laundry longevity',
      'Pure white with no colour borders',
      'Consistent shrinkage across production lots',
    ],
    tagline: 'The signature sheet behind a perfectly made bed.',
    image: img(BED[0]),
    gallery: pick(BED, 0),
    description:
      'Our flagship flat sheet, woven from long-staple Pakistani cotton in a 300 thread count sateen. The dense weave gives housekeeping a crisp, hotel-grade finish that survives hundreds of industrial cycles without pilling or greying.',
  },
  {
    id: 'bl-02',
    slug: 'duvet-cover-percale-250tc',
    name: 'Duvet Cover — Percale 250TC',
    category: 'bed-linen',
    subcategory: 'Duvet Covers',
    material: '100% Cotton Percale',
    gsm: 130,
    sizes: ['Single', 'Queen', 'King'],
    finish: 'Pure white, matte percale, concealed button closure',
    care: 'Industrial wash up to 90°C. Tumble dry low.',
    features: [
      'Crisp, breathable percale weave',
      'Concealed internal closure with corner ties',
      'Pure white, no piping or borders',
      'Sized generously for high-loft inners',
    ],
    tagline: 'A cool, matte finish that reads pressed even on the rack.',
    image: img(BED[1]),
    gallery: pick(BED, 1),
    description:
      'A pure-white percale duvet cover engineered for the crisp, cool feel guests associate with luxury properties. Corner ties keep the inner in place through the wash-and-turn cycle.',
  },
  {
    id: 'bl-03',
    slug: 'pillow-case-standard',
    name: 'Pillow Case — Standard',
    category: 'bed-linen',
    subcategory: 'Pillowcases',
    material: '100% Cotton Sateen',
    gsm: 140,
    sizes: ['Standard', 'King'],
    finish: 'Pure white, housewife style with internal flap',
    care: 'Industrial wash up to 90°C. Tumble dry low.',
    features: [
      'Housewife construction with tuck-in flap',
      'Matched to sateen sheeting range',
      'Double-stitched seams',
      'Pure white throughout',
    ],
    tagline: 'The detail guests notice at eye level.',
    image: img(BED[2]),
    gallery: pick(BED, 2),
    description:
      'Standard housewife pillowcases in the same 300TC sateen as our flagship sheeting, with an internal flap that keeps pillows dressed and neat.',
  },
  {
    id: 'bl-04',
    slug: 'pillow-case-king',
    name: 'Pillow Case — King',
    category: 'bed-linen',
    subcategory: 'Pillowcases',
    material: '100% Cotton Percale',
    gsm: 130,
    sizes: ['King'],
    finish: 'Pure white, oxford-free clean edge',
    care: 'Industrial wash up to 90°C. Tumble dry low.',
    features: [
      'Generous king proportions',
      'Clean, borderless edge',
      'Percale weave for a crisp finish',
      'Pure white throughout',
    ],
    tagline: 'Scaled for king programs and feature beds.',
    image: img(BED[3]),
    gallery: pick(BED, 3),
    description:
      'King-size percale pillowcases cut to dress oversized feature pillows without gaping, finished with a clean borderless edge.',
  },
  {
    id: 'bl-05',
    slug: 'mattress-protector-waterproof',
    name: 'Mattress Protector — Waterproof',
    category: 'bed-linen',
    subcategory: 'Protectors',
    material: 'Cotton terry face, breathable TPU membrane',
    gsm: 220,
    sizes: ['Single', 'Queen', 'King'],
    finish: 'White, fitted skirt with deep pocket',
    care: 'Machine wash up to 60°C. Tumble dry low.',
    features: [
      'Waterproof yet breathable membrane',
      'Soft cotton terry sleeping surface',
      'Deep fitted skirt for thick mattresses',
      'Quiet — no crinkle underfoot',
    ],
    tagline: 'Silent protection that guests never feel.',
    image: img(BED[4]),
    gallery: pick(BED, 4),
    description:
      'A fitted, waterproof protector that shields mattresses without the plastic crinkle. The cotton terry face breathes while the membrane blocks spills and stains.',
  },
  {
    id: 'bl-06',
    slug: 'bed-skirt-valance',
    name: 'Bed Skirt / Valance',
    category: 'bed-linen',
    subcategory: 'Valances',
    material: '100% Cotton Percale',
    gsm: 130,
    sizes: ['Single', 'Queen', 'King'],
    finish: 'Pure white, tailored box pleat',
    care: 'Industrial wash up to 90°C. Warm iron.',
    features: [
      'Tailored box-pleat drop',
      'Platform base sized to standard bases',
      'Crisp percale that holds a pressed line',
      'Pure white throughout',
    ],
    tagline: 'The clean line that hides the base.',
    image: img(BED[5]),
    gallery: pick(BED, 5),
    description:
      'A tailored valance with a box-pleat drop that conceals the bed base and storage, finished in crisp white percale that holds its line.',
  },
  {
    id: 'bl-07',
    slug: 'duvet-inner-hollowfibre',
    name: 'Duvet Inner — Hollow Fibre',
    category: 'bed-linen',
    subcategory: 'Fillings',
    material: 'Cotton casing, hollow-fibre fill',
    gsm: 300,
    sizes: ['Single', 'Queen', 'King'],
    finish: 'White, box-quilted, medium tog',
    care: 'Machine washable. Tumble dry to re-loft.',
    features: [
      'Box-quilted to prevent fill migration',
      'Medium tog for year-round KSA properties',
      'Hypoallergenic hollow-fibre fill',
      'Launderable and quick to re-loft',
    ],
    tagline: 'Even loft, wash after wash.',
    image: img(BED[6]),
    gallery: pick(BED, 6),
    description:
      'A box-quilted hollow-fibre inner tuned to a medium tog suited to climate-controlled rooms. Fully launderable and quick to re-loft in the dryer.',
  },
  {
    id: 'bl-08',
    slug: 'flat-sheet-percale',
    name: 'Flat Sheet — Percale',
    category: 'bed-linen',
    subcategory: 'Sheeting',
    material: '100% Cotton Percale',
    gsm: 130,
    sizes: ['Single', 'Queen', 'King'],
    finish: 'Pure white, deep double-fold header',
    care: 'Industrial wash up to 90°C. Tumble dry low.',
    features: [
      'Deep header fold for a crisp turn-down',
      'Cool matte percale hand',
      'Reinforced hems',
      'Pure white throughout',
    ],
    tagline: 'Built for the classic hotel turn-down.',
    image: img(BED[7]),
    gallery: pick(BED, 7),
    description:
      'A percale flat sheet with a deep double-fold header, cut for a clean turn-down and finished to survive the industrial laundry.',
  },

  // ───────────────────────── BATH ─────────────────────────
  {
    id: 'ba-01',
    slug: 'bath-sheet-1120gsm',
    name: 'Bath Sheet — 1120 GSM',
    category: 'bath',
    subcategory: 'Bath Sheets',
    material: '100% Pakistani Cotton',
    gsm: 1120,
    sizes: ['90 × 180 cm'],
    finish: 'Pure white, dobby border, double-turned hem',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Ultra-plush 1120 GSM pile',
      'Long-staple Pakistani cotton',
      'Highly absorbent, fast drying',
      'Pure white with a woven dobby border',
    ],
    tagline: 'Our flagship — the most luxurious towel we make.',
    image: img(BATH[0]),
    gallery: pick(BATH, 0),
    description:
      'The pinnacle of the range: a 1120 GSM bath sheet in dense, long-staple Pakistani cotton. The deep pile wraps the guest in weight and warmth while still drying quickly on the rail.',
  },
  {
    id: 'ba-02',
    slug: 'bath-towel-600gsm',
    name: 'Bath Towel — 600 GSM',
    category: 'bath',
    subcategory: 'Bath Towels',
    material: '100% Pakistani Cotton',
    gsm: 600,
    sizes: ['70 × 140 cm'],
    finish: 'Pure white, dobby border',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Balanced 600 GSM weight for daily turnover',
      'Soft yet hard-wearing pile',
      'Fast drying between guests',
      'Pure white throughout',
    ],
    tagline: 'The everyday workhorse of the bathroom.',
    image: img(BATH[1]),
    gallery: pick(BATH, 1),
    description:
      'A 600 GSM bath towel that balances plushness with fast turnover — soft to the guest, resilient in the laundry, and pure white lot after lot.',
  },
  {
    id: 'ba-03',
    slug: 'hand-towel-500gsm',
    name: 'Hand Towel — 500 GSM',
    category: 'bath',
    subcategory: 'Hand Towels',
    material: '100% Pakistani Cotton',
    gsm: 500,
    sizes: ['50 × 90 cm'],
    finish: 'Pure white, dobby border',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Quick-absorbing 500 GSM pile',
      'Sized for vanity and counter display',
      'Colour-fast pure white',
      'Reinforced dobby border',
    ],
    tagline: 'Neat on the rail, plush in the hand.',
    image: img(BATH[2]),
    gallery: pick(BATH, 2),
    description:
      'A 500 GSM hand towel scaled for vanity presentation, with a woven border that keeps its shape through repeated laundering.',
  },
  {
    id: 'ba-04',
    slug: 'face-towel-450gsm',
    name: 'Face Towel — 450 GSM',
    category: 'bath',
    subcategory: 'Face Towels',
    material: '100% Pakistani Cotton',
    gsm: 450,
    sizes: ['30 × 30 cm'],
    finish: 'Pure white, dobby border',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Soft 450 GSM face cloth',
      'Gentle on skin',
      'Pure white throughout',
      'Ideal for turndown and spa presentation',
    ],
    tagline: 'The small detail that finishes the set.',
    image: img(BATH[3]),
    gallery: pick(BATH, 3),
    description:
      'A soft 450 GSM face towel that completes the bathroom set — gentle on skin and pure white to match the full range.',
  },
  {
    id: 'ba-05',
    slug: 'bath-mat-1000gsm',
    name: 'Bath Mat — 1000 GSM',
    category: 'bath',
    subcategory: 'Bath Mats',
    material: '100% Pakistani Cotton',
    gsm: 1000,
    sizes: ['50 × 80 cm'],
    finish: 'White with double border — optional colour border available',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Dense 1000 GSM underfoot',
      'Double-border construction',
      'The only product offered with a colour-border option',
      'Non-slip when placed on a dry floor',
    ],
    tagline: 'The one place we allow a touch of colour.',
    image: img(BATH[4]),
    gallery: pick(BATH, 4),
    description:
      'A plush 1000 GSM bath mat with a double border. It is the single item in our catalogue offered with an optional colour border, letting properties tie the bathroom to their palette while the rest of the range stays pure white.',
  },
  {
    id: 'ba-06',
    slug: 'bathrobe-400gsm-shawl',
    name: 'Bathrobe — 400 GSM Shawl Collar',
    category: 'bath',
    subcategory: 'Bathrobes',
    material: '100% Pakistani Cotton Terry',
    gsm: 400,
    sizes: ['S/M', 'L/XL', 'One Size'],
    finish: 'Pure white, shawl collar, twin patch pockets',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Classic shawl collar',
      'Self-tie belt with belt loops',
      'Twin patch pockets',
      'Pure white terry',
    ],
    tagline: 'Spa comfort, in-room.',
    image: img(BATH[5]),
    gallery: pick(BATH, 5),
    description:
      'A 400 GSM terry bathrobe with a shawl collar and self-tie belt — the in-room touch that lifts a stay from comfortable to memorable.',
  },
  {
    id: 'ba-07',
    slug: 'pool-towel-500gsm',
    name: 'Pool Towel — 500 GSM',
    category: 'bath',
    subcategory: 'Pool & Leisure',
    material: '100% Pakistani Cotton',
    gsm: 500,
    sizes: ['80 × 160 cm'],
    finish: 'Pure white, ribbed border',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Oversized for loungers and cabanas',
      'Fast drying under sun exposure',
      'Colour-fast pure white',
      'Ribbed border for grip',
    ],
    tagline: 'Poolside presentation that holds up to chlorine.',
    image: img(BATH[6]),
    gallery: pick(BATH, 6),
    description:
      'An oversized 500 GSM pool towel built for loungers and cabanas, with a colour-fast white that resists the greying that chlorine and sun bring to lesser cotton.',
  },
  {
    id: 'ba-08',
    slug: 'wash-mitt-terry',
    name: 'Wash Mitt — Terry',
    category: 'bath',
    subcategory: 'Accessories',
    material: '100% Pakistani Cotton Terry',
    gsm: 450,
    sizes: ['One Size'],
    finish: 'Pure white, bound cuff',
    care: 'Industrial wash up to 90°C. Tumble dry.',
    features: [
      'Fits the hand for easy use',
      'Soft terry pile',
      'Bound cuff for durability',
      'Pure white throughout',
    ],
    tagline: 'A quiet upgrade to the bath set.',
    image: img(BATH[7]),
    gallery: pick(BATH, 7),
    description:
      'A soft terry wash mitt that rounds out the bathroom set, bound at the cuff to survive the laundry cycle.',
  },

  // ───────────────────────── AMENITIES ─────────────────────────
  {
    id: 'am-01',
    slug: 'shower-cap',
    name: 'Shower Cap',
    category: 'amenities',
    subcategory: 'Guest Kit',
    material: 'PEVA with elasticated trim',
    sizes: ['One Size'],
    finish: 'Frosted white, boxed or sachet',
    care: 'Single-use guest amenity.',
    features: [
      'Elasticated snug fit',
      'Frosted, understated finish',
      'Boxed or sachet presentation',
      'Custom-branded options available',
    ],
    tagline: 'The essentials, quietly done.',
    image: img(AMENITY[0]),
    gallery: pick(AMENITY, 0),
    description:
      'A frosted-white shower cap presented in a boxed or sachet format, with custom branding available for house programs.',
  },
  {
    id: 'am-02',
    slug: 'slippers-terry',
    name: 'Slippers — Terry',
    category: 'amenities',
    subcategory: 'Slippers',
    material: 'Cotton terry upper, EVA sole',
    sizes: ['One Size Fits Most'],
    finish: 'Pure white, closed toe',
    care: 'Single-use guest amenity.',
    features: [
      'Plush terry upper',
      'Cushioned EVA sole',
      'Closed-toe comfort',
      'Pure white',
    ],
    tagline: 'Soft underfoot from the first step.',
    image: img(AMENITY[1]),
    gallery: pick(AMENITY, 1),
    description:
      'Closed-toe terry slippers with a cushioned EVA sole — the plush option for suites and premium tiers.',
  },
  {
    id: 'am-03',
    slug: 'slippers-eva',
    name: 'Slippers — EVA',
    category: 'amenities',
    subcategory: 'Slippers',
    material: 'Non-woven upper, EVA sole',
    sizes: ['One Size Fits Most'],
    finish: 'White, open or closed toe',
    care: 'Single-use guest amenity.',
    features: [
      'Lightweight everyday option',
      'Open or closed toe',
      'Cost-effective for high turnover',
      'White finish',
    ],
    tagline: 'The dependable everyday slipper.',
    image: img(AMENITY[2]),
    gallery: pick(AMENITY, 2),
    description:
      'A lightweight EVA slipper for high-turnover floors, available open or closed toe and priced for volume programs.',
  },
  {
    id: 'am-04',
    slug: 'laundry-bag',
    name: 'Laundry Bag',
    category: 'amenities',
    subcategory: 'Guest Kit',
    material: 'Non-woven or cotton drawstring',
    sizes: ['One Size'],
    finish: 'White, drawstring closure',
    care: 'Reusable or single-use per program.',
    features: [
      'Drawstring closure',
      'Printable panel for house branding',
      'Non-woven or cotton options',
      'White finish',
    ],
    tagline: 'A tidy solution in the wardrobe.',
    image: img(AMENITY[3]),
    gallery: pick(AMENITY, 3),
    description:
      'A drawstring laundry bag with a printable panel for house branding, available in non-woven or cotton depending on the tier.',
  },
  {
    id: 'am-05',
    slug: 'vanity-kit',
    name: 'Vanity Kit',
    category: 'amenities',
    subcategory: 'Guest Kit',
    material: 'Cotton pads, buds, boxed set',
    sizes: ['One Size'],
    finish: 'White carton, minimal print',
    care: 'Single-use guest amenity.',
    features: [
      'Cotton pads and buds',
      'Clean, minimal carton',
      'Custom branding available',
      'Consistent with the pure-white aesthetic',
    ],
    tagline: 'Considered detail on the vanity.',
    image: img(AMENITY[4]),
    gallery: pick(AMENITY, 4),
    description:
      'A boxed vanity kit of cotton pads and buds in a clean white carton, ready for house branding.',
  },
  {
    id: 'am-06',
    slug: 'shoe-mitt',
    name: 'Shoe Mitt',
    category: 'amenities',
    subcategory: 'Guest Kit',
    material: 'Sponge with cleaning agent',
    sizes: ['One Size'],
    finish: 'White sachet',
    care: 'Single-use guest amenity.',
    features: [
      'Instant shine sponge',
      'Sachet presentation',
      'Custom branding available',
      'Compact for the amenity tray',
    ],
    tagline: 'The finishing touch before the door.',
    image: img(AMENITY[5]),
    gallery: pick(AMENITY, 5),
    description:
      'A compact shoe-shine mitt in a printed sachet — a small, appreciated detail on the amenity tray.',
  },

  // ───────────────────────── APPAREL ─────────────────────────
  {
    id: 'ap-01',
    slug: 'housekeeping-uniform',
    name: 'Housekeeping Uniform',
    category: 'apparel',
    subcategory: 'Uniforms',
    material: 'Poly-cotton twill',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    finish: 'Tailored, house-colour options',
    care: 'Industrial wash up to 60°C. Warm iron.',
    features: [
      'Durable poly-cotton twill',
      'Ease-of-movement cut',
      'House-colour and trim options',
      'Reinforced stress points',
    ],
    tagline: 'Comfort and durability for a full shift.',
    image: img(APPAREL[0]),
    gallery: pick(APPAREL, 0),
    description:
      'A tailored housekeeping uniform in hard-wearing poly-cotton twill, cut for a full shift of movement and available in house colours.',
  },
  {
    id: 'ap-02',
    slug: 'fnb-uniform',
    name: 'F&B Uniform',
    category: 'apparel',
    subcategory: 'Uniforms',
    material: 'Poly-cotton blend',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    finish: 'Service-ready, stain-resistant',
    care: 'Industrial wash up to 60°C.',
    features: [
      'Stain-resistant finish',
      'Smart service-floor cut',
      'Coordinated with house palette',
      'Breathable blend',
    ],
    tagline: 'Front-of-house polish that lasts the service.',
    image: img(APPAREL[1]),
    gallery: pick(APPAREL, 1),
    description:
      'A service-ready F&B uniform with a stain-resistant finish, cut to look sharp across a long dinner service.',
  },
  {
    id: 'ap-03',
    slug: 'chef-coat',
    name: 'Chef Coat',
    category: 'apparel',
    subcategory: 'Culinary',
    material: 'Cotton-rich twill',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    finish: 'White, double-breasted, vented back',
    care: 'Industrial wash up to 90°C.',
    features: [
      'Double-breasted for heat protection',
      'Vented back for airflow',
      'Knot or press-stud buttons',
      'Crisp white twill',
    ],
    tagline: 'Kitchen-grade, and it looks the part.',
    image: img(APPAREL[2]),
    gallery: pick(APPAREL, 2),
    description:
      'A double-breasted chef coat in cotton-rich twill with a vented back for airflow — built for the heat of the line and the scrutiny of an open kitchen.',
  },
  {
    id: 'ap-04',
    slug: 'apron-bistro',
    name: 'Apron — Bistro',
    category: 'apparel',
    subcategory: 'Culinary',
    material: 'Cotton canvas',
    sizes: ['One Size'],
    finish: 'House-colour options, adjustable neck',
    care: 'Industrial wash up to 60°C.',
    features: [
      'Adjustable neck strap',
      'Twin front pockets',
      'Durable cotton canvas',
      'House-colour options',
    ],
    tagline: 'A working apron that photographs well.',
    image: img(APPAREL[3]),
    gallery: pick(APPAREL, 3),
    description:
      'A bistro-length canvas apron with an adjustable neck and twin pockets, available in house colours to coordinate the service floor.',
  },
  {
    id: 'ap-05',
    slug: 'spa-uniform',
    name: 'Spa Uniform',
    category: 'apparel',
    subcategory: 'Uniforms',
    material: 'Soft poly-cotton',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    finish: 'White or neutral, relaxed tunic cut',
    care: 'Industrial wash up to 60°C.',
    features: [
      'Relaxed, quiet tunic cut',
      'Soft, movement-friendly fabric',
      'White and neutral options',
      'Coordinated with treatment-room linen',
    ],
    tagline: 'Calm, quiet, and easy to move in.',
    image: img(APPAREL[4]),
    gallery: pick(APPAREL, 4),
    description:
      'A relaxed spa tunic in soft poly-cotton, cut for quiet movement and available in white and neutral tones to match the treatment room.',
  },
  {
    id: 'ap-06',
    slug: 'concierge-waistcoat',
    name: 'Concierge Waistcoat',
    category: 'apparel',
    subcategory: 'Uniforms',
    material: 'Structured poly-wool blend',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    finish: 'House-colour, tailored fit',
    care: 'Dry clean or gentle machine wash.',
    features: [
      'Structured, tailored silhouette',
      'House-colour and trim options',
      'Welt pockets',
      'Front-of-house polish',
    ],
    tagline: 'The lobby’s first impression.',
    image: img(APPAREL[5]),
    gallery: pick(APPAREL, 5),
    description:
      'A structured concierge waistcoat in a poly-wool blend, tailored for the lobby and finished in house colours.',
  },

  // ───────────────────────── HEALTHCARE ─────────────────────────
  {
    id: 'hc-01',
    slug: 'patient-gown',
    name: 'Patient Gown',
    category: 'healthcare',
    subcategory: 'Patient Wear',
    material: 'Poly-cotton, fluid-resistant option',
    sizes: ['Universal', 'Bariatric'],
    finish: 'White or clinical print, rear ties',
    care: 'Industrial wash up to 90°C. Barrier-launderable.',
    features: [
      'Rear-tie access',
      'Fluid-resistant option',
      'Universal and bariatric sizing',
      'Barrier-laundry compatible',
    ],
    tagline: 'Dignity and hygiene, standardised.',
    image: img(HEALTH[0]),
    gallery: pick(HEALTH, 0),
    description:
      'A rear-tie patient gown produced to hospital hygiene standards, available with a fluid-resistant finish and in universal and bariatric sizing.',
  },
  {
    id: 'hc-02',
    slug: 'surgical-drape',
    name: 'Surgical Drape',
    category: 'healthcare',
    subcategory: 'Theatre',
    material: 'Reinforced cotton or SMS',
    sizes: ['Standard', 'Fenestrated'],
    finish: 'Clinical white/green, reinforced zones',
    care: 'Barrier-launderable or single-use per spec.',
    features: [
      'Reinforced critical zones',
      'Fenestrated options',
      'Reusable or single-use per protocol',
      'Produced to clinical standards',
    ],
    tagline: 'Precision textiles for the theatre.',
    image: img(HEALTH[1]),
    gallery: pick(HEALTH, 1),
    description:
      'Surgical drapes with reinforced critical zones, produced to clinical standards in reusable and single-use specifications.',
  },
  {
    id: 'hc-03',
    slug: 'hospital-bed-linen',
    name: 'Hospital Bed Linen',
    category: 'healthcare',
    subcategory: 'Ward Linen',
    material: '100% Cotton or poly-cotton',
    gsm: 130,
    sizes: ['Ward Standard'],
    finish: 'White, barrier-launderable',
    care: 'Industrial wash up to 90°C with thermal disinfection.',
    features: [
      'Withstands thermal disinfection',
      'High-turnover durability',
      'Consistent white for hygiene signalling',
      'Ward-standard sizing',
    ],
    tagline: 'Ward linen that survives the disinfection cycle.',
    image: img(HEALTH[2]),
    gallery: pick(HEALTH, 2),
    description:
      'Ward bed linen engineered for thermal disinfection and high turnover, holding a consistent white that signals hygiene at a glance.',
  },
  {
    id: 'hc-04',
    slug: 'scrubs',
    name: 'Scrubs',
    category: 'healthcare',
    subcategory: 'Staff Wear',
    material: 'Poly-cotton',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    finish: 'Clinical colours, V-neck top',
    care: 'Industrial wash up to 90°C.',
    features: [
      'V-neck top and drawstring trouser',
      'Multiple utility pockets',
      'Colour-coded by department',
      'Durable through frequent laundering',
    ],
    tagline: 'Comfort and hygiene through the shift.',
    image: img(HEALTH[3]),
    gallery: pick(HEALTH, 3),
    description:
      'A V-neck scrub set in durable poly-cotton with utility pockets, available in department colour codes and built for frequent hot laundering.',
  },
  {
    id: 'hc-05',
    slug: 'theatre-gown',
    name: 'Theatre Gown',
    category: 'healthcare',
    subcategory: 'Theatre',
    material: 'Reinforced poly-cotton',
    sizes: ['S/M', 'L/XL'],
    finish: 'Clinical, reinforced front and cuffs',
    care: 'Barrier-launderable.',
    features: [
      'Reinforced front and cuffs',
      'Secure rear closure',
      'Barrier-laundry compatible',
      'Produced to clinical standards',
    ],
    tagline: 'Reinforced where it matters.',
    image: img(HEALTH[4]),
    gallery: pick(HEALTH, 4),
    description:
      'A reinforced theatre gown with strengthened front and cuffs and a secure rear closure, compatible with barrier laundering.',
  },
  {
    id: 'hc-06',
    slug: 'incontinence-underpad',
    name: 'Incontinence Underpad',
    category: 'healthcare',
    subcategory: 'Ward Linen',
    material: 'Cotton face, waterproof backing',
    gsm: 200,
    sizes: ['Standard'],
    finish: 'White, quilted absorbent core',
    care: 'Industrial wash up to 90°C.',
    features: [
      'Absorbent quilted core',
      'Waterproof backing',
      'Reusable and launderable',
      'Withstands thermal disinfection',
    ],
    tagline: 'Reusable protection for the ward.',
    image: img(HEALTH[5]),
    gallery: pick(HEALTH, 5),
    description:
      'A reusable, launderable underpad with a quilted absorbent core and waterproof backing, built to survive thermal disinfection.',
  },
];

// ── Helpers ──
export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.category === category && p.slug === slug);

export const getProductsByCategory = (category: ProductCategory) =>
  products.filter((p) => p.category === category);

export const getRelatedProducts = (product: Product, count = 4) =>
  products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, count);

export const allMaterials = Array.from(
  new Set(products.map((p) => p.material))
).sort();

export const allSizes = Array.from(
  new Set(products.flatMap((p) => p.sizes))
).sort();
