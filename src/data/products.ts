export type Size = 'S' | 'M' | 'L' | 'XL'
export type ProductCategory = 'tees' | 'vault'

export type Spec = { label: string; value: string }

export type Product = {
  slug: string
  name: string
  price: number
  category: ProductCategory
  categoryLabel: string
  status: 'live' | 'soon'
  /** studio frame tone the supplied image sits on */
  frame: 'light' | 'dark'
  colorway: string
  tagline: string
  description: string
  /** front product image; null renders the dark "image pending upload" box */
  frontImage: string | null
  /** optional back photo — leave null / empty when no back photo is provided */
  backImage?: string | null
  frontImageAlt: string
  backImageAlt: string
  fabric: string
  print: string
  fit: string
  care: string
  specs: Spec[]
  sizes: Size[]
  pairing: string[]
  index: string
}

const SIZES: Size[] = ['S', 'M', 'L', 'XL']

const FABRIC_NOTE =
  '420GSM cotton French terry, 100% cotton. Garment-washed before cutting so the body keeps its shape and the black stays flat, not shiny.'

const PRINT_NOTE =
  'High-density screen + puff.'

const FIT_NOTE =
  'Boxy, cropped body, dropped shoulder.'

const CARE_NOTE = 'Follow the care label inside the garment.'

const teeSpecs = (colourway: string): Spec[] => [
  { label: 'Colourway', value: colourway },
  { label: 'Fit', value: 'Boxy, cropped body, dropped shoulder' },
  { label: 'Fabric', value: '420GSM cotton French terry' },
  { label: 'Composition', value: '100% cotton body, 96% cotton / 4% elastane rib' },
  { label: 'Closure', value: 'Full-length YKK zip, mock neck' },
  { label: 'Details', value: 'Contrast piping, embroidered CD, sleeve stars' },
  { label: 'Sizes', value: 'S, M, L, XL' },
  { label: 'Status', value: 'Pre-order — Drop 01' },
  { label: 'Run', value: 'Drop 01 — limited run' },
]

export const products: Product[] = [
  {
    slug: 'olive-camo-tee',
    name: 'Olive Camo Tee',
    price: 55.8,
    category: 'tees',
    categoryLabel: 'Camo Tees',
    status: 'live',
    frame: 'light',
    colorway: 'Olive / Brown Camo',
    index: '01',
    tagline: 'NOT WISHING FOR iT. I\'M WORKiN FOR iT. — boxy olive camo tee, open for pre-order.',
    description:
      'Boxy camo tee in an olive and brown camo colourway. The front carries the hand-drawn “NOT WISHING FOR iT. I\'M WORKiN FOR iT.” graphic with the CASH winged-C mark. Drop 01 is open for pre-order in sizes S–XL.',
    frontImage: '/images/olive-camo-tee.png',
    backImage: null,
    frontImageAlt: 'CASH Clothing olive and brown camo boxy tee, front view with the NOT WISHING FOR iT. I\'M WORKiN FOR iT. graphic',
    backImageAlt: 'CASH Clothing olive and brown camo tee, back view',
    fabric: FABRIC_NOTE,
    print: PRINT_NOTE,
    fit: FIT_NOTE,
    care: CARE_NOTE,
    specs: teeSpecs('Olive / brown camo'),
    sizes: SIZES,
    pairing: ['navy-camo-tee', 'red-camo-tee'],
  },
  {
    slug: 'navy-camo-tee',
    name: 'Navy Camo Tee',
    price: 55.8,
    category: 'tees',
    categoryLabel: 'Camo Tees',
    status: 'live',
    frame: 'light',
    colorway: 'Navy / Blue Camo',
    index: '02',
    tagline: 'NOT WISHING FOR iT. I\'M WORKiN FOR iT. — boxy navy camo tee, open for pre-order.',
    description:
      'Boxy camo tee in a navy and blue camo colourway. The front carries the hand-drawn “NOT WISHING FOR iT. I\'M WORKiN FOR iT.” graphic with the CASH winged-C mark. Drop 01 is open for pre-order in sizes S–XL.',
    frontImage: '/images/navy-camo-tee.png',
    backImage: null,
    frontImageAlt: 'CASH Clothing navy and blue camo boxy tee, front view with the NOT WISHING FOR iT. I\'M WORKiN FOR iT. graphic',
    backImageAlt: 'CASH Clothing navy and blue camo tee, back view',
    fabric: FABRIC_NOTE,
    print: PRINT_NOTE,
    fit: FIT_NOTE,
    care: CARE_NOTE,
    specs: teeSpecs('Navy / blue camo'),
    sizes: SIZES,
    pairing: ['olive-camo-tee', 'red-camo-tee'],
  },
  {
    slug: 'red-camo-tee',
    name: 'Red Camo Tee',
    price: 55.8,
    category: 'tees',
    categoryLabel: 'Camo Tees',
    status: 'live',
    frame: 'light',
    colorway: 'Red / Burgundy Camo',
    index: '03',
    tagline: 'NOT WISHING FOR iT. I\'M WORKiN FOR iT. — boxy red camo tee, open for pre-order.',
    description:
      'Boxy camo tee in a red and burgundy camo colourway. The front carries the hand-drawn “NOT WISHING FOR iT. I\'M WORKiN FOR iT.” graphic with the CASH winged-C mark. Drop 01 is open for pre-order in sizes S–XL.',
    frontImage: '/images/red-camo-tee.png',
    backImage: '/images/red-camo-tee-back.jpg',
    frontImageAlt: 'CASH Clothing red and burgundy camo boxy tee, front view with the NOT WISHING FOR iT. I\'M WORKiN FOR iT. graphic',
    backImageAlt: 'CASH Clothing red and burgundy camo tee, back view',
    fabric: FABRIC_NOTE,
    print: PRINT_NOTE,
    fit: FIT_NOTE,
    care: CARE_NOTE,
    specs: teeSpecs('Red / burgundy camo'),
    sizes: SIZES,
    pairing: ['olive-camo-tee', 'navy-camo-tee'],
  },
  {
    slug: 'washed-blue-tee',
    name: 'Washed Blue Tee',
    price: 55.8,
    category: 'tees',
    categoryLabel: 'Washed Tees',
    status: 'live',
    frame: 'light',
    colorway: 'Blue / Washed',
    index: '04',
    tagline: 'Creativity and Street Heritage — washed blue tee with red script, open for pre-order.',
    description:
      'Washed tee in a blue colourway with red “CREATIVITY AND STREET HERITAGE” script and the CASH winged-C mark. Drop 01 is open for pre-order in sizes S–XL.',
    frontImage: '/images/cash-editorial-lookbook.jpg',
    backImage: '/images/cash-lookbook-tee-back.jpg',
    frontImageAlt: 'CASH Clothing washed blue tee, front view with red Creativity And Street Heritage script',
    backImageAlt: 'CASH Clothing washed blue tee, back view',
    fabric: FABRIC_NOTE,
    print: 'High-density screen + puff.',
    fit: FIT_NOTE,
    care: CARE_NOTE,
    specs: teeSpecs('Blue / washed'),
    sizes: SIZES,
    pairing: ['washed-black-tee', 'red-camo-tee'],
  },
  {
    slug: 'washed-black-tee',
    name: 'Washed Black Tee',
    price: 55.8,
    category: 'tees',
    categoryLabel: 'Washed Tees',
    status: 'live',
    frame: 'dark',
    colorway: 'Black / Washed',
    index: '05',
    tagline: 'Creativity and Street Heritage — washed black tee, open for pre-order.',
    description:
      'Washed tee in a black colourway with the CASH winged-C mark. Drop 01 is open for pre-order in sizes S–XL.',
    frontImage: '/images/cash-washed-tee-black.jpg',
    backImage: '/images/cash-washed-tee-black-back.jpg',
    frontImageAlt: 'CASH Clothing washed black tee, front view',
    backImageAlt: 'CASH Clothing washed black tee, back view',
    fabric: FABRIC_NOTE,
    print: 'High-density screen + puff.',
    fit: FIT_NOTE,
    care: CARE_NOTE,
    specs: teeSpecs('Black / washed'),
    sizes: SIZES,
    pairing: ['washed-blue-tee', 'red-camo-tee'],
  },
  {
    slug: '444-vault',
    name: '444 Vault',
    price: 0,
    category: 'vault',
    categoryLabel: '444 Vault',
    status: 'soon',
    frame: 'dark',
    colorway: 'Next drop coming soon',
    index: '06',
    tagline: 'Next drop coming soon. Locked until release.',
    description:
      'A locked slot for the next CASH Clothing drop. The 444 Vault is not purchasable yet — it opens when the next drop lands.',
    frontImage: null,
    backImage: null,
    frontImageAlt: 'CASH Clothing 444 Vault — next drop coming soon',
    backImageAlt: 'CASH Clothing 444 Vault — next drop coming soon',
    fabric: 'Details unlock with the next drop.',
    print: 'The next CASH Clothing drop is still in the studio.',
    fit: 'Sizing and fit will be confirmed when the next drop opens.',
    care: 'Not available yet.',
    specs: [
      { label: 'Status', value: 'COMING SOON — not purchasable' },
      { label: 'Access', value: '444 VIP gets first access' },
      { label: 'Run', value: 'CASH Clothing' },
    ],
    sizes: SIZES,
    pairing: [],
  },
]

export const sizeGuide = {
  tees: {
    columns: ['Size', 'Chest', 'Length', 'Shoulder'],
    rows: [
      ['S', '—', '—', '—'],
      ['M', '—', '—', '—'],
      ['L', '—', '—', '—'],
      ['XL', '—', '—', '—'],
    ],
    note: 'Exact garment measurements will be added once confirmed. The tees are cut with a boxy fit — if you are between sizes, take the larger one.',
  },
}

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug)

export const bySlug = (slug: string) => getProduct(slug)

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
