export type ProductCategory = 'Lighting' | 'Seating' | 'Objects';

export interface ProductVariant {
  id: string;
  name: string;
  swatchHex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  availability: 'In Stock' | 'Limited Run';
  image: string;
  alt: string;
  materialSummary: string;
  description: string;
  dimensions: string;
  weight: string;
  origin: string;
  leadTime: string;
  careNote: string;
  variants: ProductVariant[];
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_architectural_living_1795708418182.jpg',
  alt: 'Sunlit Scandinavian architectural gallery living room featuring a smoked oak lounge chair, brushed brass arc floor lamp, and raw travertine plinth',
};

export const ATELIER_IMAGE = {
  src: '/src/assets/images/atelier_craftsmanship_bench_1795708421903.jpg',
  alt: 'Master woodworker inspecting oak mortise-and-tenon joinery samples, solid brass hardware, architectural scale drawings, and ceramic glaze tiles in the Copenhagen workshop',
};

export const PRODUCTS: Product[] = [
  {
    id: 'solvik-dome-lamp',
    sku: 'KF-LT-104',
    name: 'Solvik Dome Table Lamp',
    category: 'Lighting',
    price: 390,
    availability: 'In Stock',
    image: '/src/assets/images/product_dome_lamp_1795708420478.jpg',
    alt: 'Solvik brushed aluminum and frosted opal glass dome table lamp resting on a pale limestone pedestal',
    materialSummary: 'Brushed Aluminum · Mouth-Blown Opal Glass',
    description:
      'Turned from a solid billet of marine-grade aluminum and crowned with a triplex mouth-blown opal glass diffuser. An integrated rotary brass dimmer modulates warm 2700K illumination from ambient dusk glow to crisp task light.',
    dimensions: 'Ø 28 × H 38 cm',
    weight: '3.4 kg',
    origin: 'Copenhagen, Denmark',
    leadTime: 'Ships within 48 hours',
    careNote: 'Wipe aluminum column with a dry microfiber cloth; avoid abrasive polishes.',
    variants: [
      { id: 'brushed-aluminum', name: 'Brushed Aluminum', swatchHex: '#C5C7C4' },
      { id: 'anodized-graphite', name: 'Anodized Graphite', swatchHex: '#3A3B38' },
    ],
  },
  {
    id: 'aarhus-cantilever-chair',
    sku: 'KF-ST-208',
    name: 'Aarhus Smoked Oak Chair',
    category: 'Seating',
    price: 680,
    availability: 'In Stock',
    image: '/src/assets/images/product_oak_chair_1795708419647.jpg',
    alt: 'Aarhus sculptural solid smoked oak dining chair with steam-bent curved backrest and exposed wedged tenon joinery',
    materialSummary: 'FSC Smoked European Oak · Natural Hardwax Oil',
    description:
      'Steam-bent from a single continuous crest rail of European oak, joined to tapered legs via exposed wedged mortise-and-tenon joints. Ergonomically dished seat pan offers lasting dining or study comfort without upholstery.',
    dimensions: 'W 54 × D 51 × H 77 cm (Seat H 45 cm)',
    weight: '6.2 kg',
    origin: 'Jutland Joinery, Denmark',
    leadTime: 'Ships within 48 hours',
    careNote: 'Refresh annually with cold-pressed linseed oil soap to preserve satin grain.',
    variants: [
      { id: 'smoked-oak', name: 'Smoked Oak', swatchHex: '#4A392C' },
      { id: 'soaped-white-oak', name: 'Soaped White Oak', swatchHex: '#CBB89D' },
    ],
  },
  {
    id: 'fjord-ceramic-vessels',
    sku: 'KF-OB-312',
    name: 'Fjord Stoneware Vessel Pair',
    category: 'Objects',
    price: 185,
    availability: 'Limited Run',
    image: '/src/assets/images/product_ceramic_vessel_1795708419665.jpg',
    alt: 'Fjord hand-thrown matte mineral-grey stoneware architectural pitcher and sculptural vase set on travertine',
    materialSummary: 'High-Fired Bornholm Stoneware · Iron Speckle Glaze',
    description:
      'Wheel-thrown in small numbered batches using iron-rich Bornholm clay and finished in a matte mineral ash glaze. Sold as an architectural pair comprising the faceted pouring pitcher and asymmetric amphora.',
    dimensions: 'Pitcher H 24 cm · Vessel H 21 cm',
    weight: '2.1 kg (pair)',
    origin: 'Bornholm Kiln, Denmark',
    leadTime: 'Batch of 40 · Ships in 3 days',
    careNote: 'Watertight interior glaze; hand wash gently with warm water and mild soap.',
    variants: [
      { id: 'mineral-grey', name: 'Mineral Grey', swatchHex: '#7E827D' },
      { id: 'raw-chalk', name: 'Raw Chalk', swatchHex: '#DEDBD2' },
    ],
  },
  {
    id: 'krono-linear-console',
    sku: 'KF-ST-215',
    name: 'Krono Linear Console Bench',
    category: 'Seating',
    price: 890,
    availability: 'In Stock',
    image: '/src/assets/images/product_linear_console_1795708421473.jpg',
    alt: 'Krono minimalist solid pale ash wood and brushed stainless steel console bench against matte plaster wall',
    materialSummary: 'Solid Danish Ash · Brushed 304 Stainless Steel',
    description:
      'Designed to anchor entry corridors, gallery landings, or dining tables. A 40mm solid plank of quarter-sawn ash rests effortlessly inside folded brushed stainless steel trestle frames with recessed felt glides.',
    dimensions: 'W 160 × D 40 × H 44 cm',
    weight: '19.5 kg',
    origin: 'Copenhagen, Denmark',
    leadTime: 'White-glove delivery in 5 days',
    careNote: 'Clean steel trestles with warm damp cloth; dry timber surface immediately after spills.',
    variants: [
      { id: 'pale-ash', name: 'Natural Pale Ash', swatchHex: '#D8C7AE' },
      { id: 'charred-ash', name: 'Charred Ash', swatchHex: '#2C2B29' },
    ],
  },
  {
    id: 'vester-ribbed-pendant',
    sku: 'KF-LT-119',
    name: 'Vester Ribbed Glass Pendant',
    category: 'Lighting',
    price: 460,
    availability: 'Limited Run',
    image: '/src/assets/images/product_ribbed_pendant_1795708421268.jpg',
    alt: 'Vester cast aged bronze and vertically fluted clear borosilicate glass pendant light with warm filament glow',
    materialSummary: 'Sand-Cast Aged Bronze · Fluted Borosilicate Glass',
    description:
      'Vertical borosilicate glass rods refract light cleanly across dining surfaces while shielding direct glare. Suspended from a solid sand-cast bronze canopy with adjustable braided textile cord up to 240 cm.',
    dimensions: 'Ø 18 × H 34 cm (Drop max 240 cm)',
    weight: '3.9 kg',
    origin: 'Malmö Foundry & Copenhagen',
    leadTime: 'Ships within 72 hours',
    careNote: 'Includes warm 2400K dimmable LED filament lamp; unlacquered bronze patinates naturally.',
    variants: [
      { id: 'aged-bronze', name: 'Aged Bronze', swatchHex: '#4E4134' },
      { id: 'raw-brass', name: 'Unlacquered Brass', swatchHex: '#B69354' },
    ],
  },
  {
    id: 'nordhavn-woven-bench',
    sku: 'KF-ST-224',
    name: 'Nordhavn Woven Linen Bench',
    category: 'Seating',
    price: 740,
    availability: 'In Stock',
    image: '/src/assets/images/product_woven_bench_1795708423209.jpg',
    alt: 'Nordhavn solid white oak bench hand-woven with unbleached Belgian linen cord on pale limestone floor',
    materialSummary: 'Oiled White Oak · Hand-Woven Belgian Linen Cord',
    description:
      'Over 140 meters of twisted 3-ply unbleached Belgian linen cord are hand-tensioned in a classic double-weave across a solid white oak frame. Engineered for bedroom foot-of-bed placement or architectural dressing rooms.',
    dimensions: 'W 132 × D 42 × H 45 cm',
    weight: '9.8 kg',
    origin: 'Aarhus, Denmark',
    leadTime: 'Ships within 48 hours',
    careNote: 'Vacuum woven linen cord lightly using a soft brush attachment.',
    variants: [
      { id: 'natural-linen', name: 'Oiled Oak & Linen', swatchHex: '#B99D79' },
      { id: 'smoked-linen', name: 'Smoked Oak & Flax', swatchHex: '#625343' },
    ],
  },
];

export const ATELIER_PRINCIPLES = [
  {
    number: '01.',
    title: 'Kiln-Dried European Timber',
    body: 'Every chair rail and bench plank is milled from single-origin FSC oak and ash seasoned to 8% moisture content, preventing seasonal warping across dry or coastal interiors.',
  },
  {
    number: '02.',
    title: 'Unlacquered Architectural Metals',
    body: 'We reject synthetic clear-coats on brass and cast bronze. Our hardware and lighting canopies are hand-brushed and waxed so they deepen into an honest patina over decades of touch.',
  },
  {
    number: '03.',
    title: 'Small-Batch Mineral Stoneware',
    body: 'Fired at 1280°C in gas reduction kilns on Bornholm Island, each ceramic vessel carries natural iron speckling and a vitrified interior safe for daily botanical display.',
  },
];

export const FREE_SHIPPING_THRESHOLD = 450;
export const STANDARD_SHIPPING_FEE = 35;
