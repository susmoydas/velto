// All copy is velto's own. Photos: Unsplash (unsplash.com), bundled in public/img.
const I = (id) => `img/p-${id}.jpg`;
export const studio = {
  name: 'velto',
  city: 'Kyoto, Japan',
  tagline: 'Independent creative studio — Kyoto, Japan.',
  intro: 'We design brands that feel calm, crafted and alive — from the first sketch to the last pixel.',
  email: 'studio@velto.jp',
  phone: '+81 75 000 0000',
  address: '2-14 Gion, Higashiyama, Kyoto',
};
const base = [
  [
    'kaze-tea',
    'Kaze Tea House',
    'Food & Drink',
    'Branding',
    'Identity, Packaging, Website',
    2026,
    [
      '1631191768010-4f63af7c5a0c',
      '1666445759502-85124c28524e',
      '1675487296580-309b28300a16',
      '1641548059198-60db86e48ef0',
      '1532136868905-8094ef8ef5f2',
    ],
    'A 90-year-old tea house in Uji wanted to welcome a younger crowd without losing its quiet soul. We drew a brush-stroke mark from the family crest, designed washi-paper packaging and built an online shop that moves as slowly as a pour.',
  ],
  [
    'atelier-noa',
    'Atelier Noa',
    'Accessories',
    'Campaign',
    'Art Direction, Photography, Website',
    2026,
    [
      '1606522754091-a3bbf9ad4cb3',
      '1621341103818-01dada8c6ef8',
      '1783427298991-38bdd6245772',
      '1712296670898-7a86cb09b69b',
      '1645521112600-f71c22478ebb',
    ],
    'For Noa’s SS26 accessories line we art-directed a still-life campaign around light and shadow, then turned it into a scroll-driven lookbook where every product casts its own shadow.',
  ],
  [
    'kumo-fragrance',
    'KUMO Fragrance',
    'Beauty',
    'Branding',
    'Identity, Bottle Design, Website',
    2026,
    [
      '1705899853374-d91c048b81d2',
      '1705899844877-81bb0a0665c1',
      '1594125311687-3b1b3eafa9f4',
      '1760920250029-36af9369a0bb',
      '1571206508927-2ef3026ada5d',
    ],
    'Three scents inspired by Kyoto weather — morning mist, summer rain, winter cedar. A cloud-soft identity, weighted glass bottles and a site you can almost smell.',
  ],
  [
    'ame-skincare',
    'Ame Skincare',
    'Beauty',
    'Packaging',
    'Naming, Identity, Packaging',
    2025,
    [
      '1633171036157-78d53387fdc0',
      '1664216294580-079bc527ae49',
      '1714041691623-35d1b8c5e28b',
      '1706419972358-028e2c713133',
      '1572853566597-b83cde546912',
    ],
    'Ame means rain. We named the brand, built a system of soft gradients inspired by wet stone, and designed refillable bottles that are as pleasant to keep as to use.',
  ],
  [
    'mori-living',
    'Mori Living',
    'Furniture',
    'E-Commerce',
    'Design, Development, 3D',
    2025,
    [
      '1597072689227-8882273e8f6a',
      '1650476524564-f94dc9669067',
      '1699588772787-1eed3b726e0a',
      '1774294067819-91abcd349372',
      '1512972972907-6d71529c5e92',
    ],
    'A furniture maker from Hida. We photographed each piece against plain paper and built a store with 3D previews, so customers see the grain before they buy.',
  ],
  [
    'tsuki-ceramics',
    'Tsuki Ceramics',
    'Craft',
    'Website',
    'Photography, Design, Development',
    2025,
    [
      '1631125915902-d8abe9225ff2',
      '1594761077405-876e6bf97b50',
      '1607627771342-497a82615fda',
      '1706511092839-a184c0acc499',
      '1510035618584-c442b241abe7',
    ],
    'A two-person pottery studio. A quiet portfolio and small shop where each bowl gets its own page, story and glaze notes — released in monthly “moons”.',
  ],
  [
    'hoshi-records',
    'HOSHI Records',
    'Music',
    'Campaign',
    'Motion, Interactive, Website',
    2024,
    [
      '1492560704044-e15259ca1c61',
      '1602848596718-45693ff58c78',
      '1492284163710-4eef97892705',
      '1458560871784-56d23406c091',
      '1602848597239-b63398805e3f',
    ],
    'An independent label for Tokyo night music. A motion identity, an audio-reactive website and a visual system that changes with every release.',
  ],
  [
    'shizuku-bottles',
    'Shizuku Bottles',
    'Lifestyle',
    'Product',
    'Product Design, Identity, Website',
    2024,
    [
      '1609064672630-cd07b0c03909',
      '1591704951890-0862b2e98acb',
      '1687472238512-ccbfd3fa9238',
      '1605714312496-01e90cb509cc',
      '1523263889714-d345f8119047',
    ],
    'Shizuku means droplet. Reusable bottles in muted mineral colours, with a launch site where each colour pours into the next.',
  ],
];
export const works = base.map(([slug, title, industry, category, scope, year, ids, desc], i) => ({
  slug,
  title,
  industry,
  category,
  scope,
  year,
  desc,
  n: String(i + 1).padStart(2, '0'),
  image: I(ids[0]),
  gallery: ids.slice(1).map(I),
  client: title,
  duration: ['10 weeks', '14 weeks', '6 months'][i % 3],
}));
export const services = [
  ['brand', 'Brand Identity', 'Naming, strategy, logo and visual systems that hold up for decades.'],
  ['web', 'Websites & Digital', 'Editorial sites and stores, designed and engineered in-house.'],
  ['motion', 'Motion & Interactive', 'Animation, 3D and playful interactions that make brands feel alive.'],
  ['pack', 'Packaging & Print', 'Objects people keep — boxes, labels, books and signage.'],
];
export const stats = [
  [48, 'brands launched'],
  [12, 'people in the studio'],
  [6, 'years in Kyoto'],
  [9, 'countries served'],
];
export const steps = [
  ['Listen', 'We start with a slow week of interviews, visits and research.'],
  ['Shape', 'Ideas become sketches, then a clear direction we agree on together.'],
  ['Craft', 'Design and code happen side by side, refined until it feels effortless.'],
  ['Care', 'After launch we stay close — measuring, tuning and growing with you.'],
];
export const team = [
  ['Aiko Tanabe', 'Founder, Creative Director'],
  ['Kenji Morita', 'Design Lead'],
  ['Mei Sato', 'Technical Director'],
  ['Haru Ito', 'Motion Designer'],
];
export const clients = [
  'Kaze Tea House',
  'Atelier Noa',
  'KUMO Fragrance',
  'Ame Skincare',
  'Mori Living',
  'Tsuki Ceramics',
  'HOSHI Records',
  'Shizuku Bottles',
];
export const lab = [
  ['01', 'White Vessel', 'Still life, WebGL — 2026', '1667312939934-60fc3bfa4ec0'],
  ['02', 'Silk', 'Cloth simulation — 2026', '1634665810235-011d663754e7'],
  ['03', 'Soft Light', 'Light study — 2026', '1637841099236-a9f2d821aaa3'],
  ['04', 'Table', 'Ceramics, 3D — 2025', '1638303322580-5e6aacd59c0d'],
  ['05', 'Seat', 'Form study — 2025', '1722419783796-79959484aff9'],
  ['06', 'Corner', 'Interior, Motion — 2025', '1578500467296-441a11d5d55a'],
].map(([n, title, tags, u]) => ({ n, title, tags, image: `img/p-${u}.jpg` }));
// ---- v2 content ----
studio.formEndpoint = ''; // e.g. 'https://formspree.io/f/xxxxxx' — leave empty for demo mode
export const testimonials = [
  [
    'velto listened before they designed. Our tea house finally looks the way it feels.',
    'Yui Kanda',
    'Owner, Kaze Tea House',
  ],
  ['Quiet, precise and fast. The new site doubled our online orders in a season.', 'Ren Okabe', 'Founder, Mori Living'],
  ['They treated our bottles like ceramics. Every detail was considered.', 'Sora Mizuno', 'Brand Lead, KUMO Fragrance'],
];
export const plans = [
  [
    'Seed',
    '¥480k',
    'For new studios and small shops.',
    ['Logo & basic identity', 'One-page website', '2 revision rounds', '4 weeks'],
  ],
  [
    'Grow',
    '¥1.2M',
    'For brands ready for their next step.',
    ['Full identity system', 'Website up to 8 pages', 'Art direction & photo', '8–10 weeks'],
    true,
  ],
  [
    'Bloom',
    'Custom',
    'For long partnerships and launches.',
    ['Strategy & naming', 'Website, store & 3D', 'Packaging & print', 'Ongoing care'],
  ],
];
export const faqs = [
  [
    'How long does a project take?',
    'Most identity projects take 6–10 weeks. Websites take 8–14 weeks depending on size.',
  ],
  [
    'Do you work with clients outside Japan?',
    'Yes — about half of our clients are abroad. We work in English and Japanese.',
  ],
  ['Can we start with a small project?', 'Of course. Many partnerships began with a single label or landing page.'],
  ['Who owns the final files?', 'You do. After final payment all design files and source code are yours.'],
  [
    'Do you offer support after launch?',
    'Every project includes 30 days of care, and monthly care plans are available.',
  ],
];
const P = (id) => `img/p-${id}.jpg`;
export const people = [
  ['Aiko Tanabe', 'Founder, Creative Director', P('1631125916276-69bcd14e3980')],
  ['Kenji Morita', 'Design Lead', P('1639146345978-a04a1b5141f0')],
  ['Mei Sato', 'Technical Director', P('1711357193682-0637d9478e08')],
  ['Haru Ito', 'Motion Designer', P('1599070782121-5b0c8d831d15')],
];
export const jobs = [
  ['Senior Brand Designer', 'Kyoto · Full-time'],
  ['Creative Developer (WebGL)', 'Remote · Full-time'],
  ['Design Intern', 'Kyoto · 6 months'],
];
export const posts = [
  [
    'slow-design',
    'Why we design slowly',
    'Process',
    'Mar 2026',
    P('1766848482243-4379ac576b1d'),
    'Speed is easy. Care takes time. Here is how a slow first week saves months later.',
  ],
  [
    'paper-and-pixels',
    'Paper and pixels',
    'Craft',
    'Feb 2026',
    P('1632601809698-5d3d51991ebd'),
    'What washi paper taught us about texture, light and restraint on screen.',
  ],
  [
    'naming-ame',
    'Naming a brand after rain',
    'Case notes',
    'Jan 2026',
    P('1633171036157-78d53387fdc0'),
    'The story behind Ame Skincare — from 300 names to one quiet word.',
  ],
  [
    'webgl-calm',
    'Calm motion with WebGL',
    'Code',
    'Dec 2025',
    P('1667312939934-60fc3bfa4ec0'),
    'How we build the paper-twist effect without making anyone dizzy.',
  ],
].map(([slug, title, tag, date, image, excerpt]) => ({ slug, title, tag, date, image, excerpt }));

// Service details: images (front, back) and deliverables for the Services page.
export const serviceDetail = {
  brand: {
    imgs: [P('1631191768010-4f63af7c5a0c'), P('1666445759502-85124c28524e')],
    items: ['Strategy', 'Naming', 'Logo', 'Visual system', 'Guidelines'],
  },
  web: {
    imgs: [P('1597072689227-8882273e8f6a'), P('1650476524564-f94dc9669067')],
    items: ['UX & UI', 'Next.js / React', 'E-commerce', 'CMS', 'SEO'],
  },
  motion: {
    imgs: [P('1492560704044-e15259ca1c61'), P('1602848596718-45693ff58c78')],
    items: ['Motion identity', 'WebGL', '3D', 'Sound', 'Social'],
  },
  pack: {
    imgs: [P('1705899853374-d91c048b81d2'), P('1594125311687-3b1b3eafa9f4')],
    items: ['Packaging', 'Labels', 'Print', 'Books', 'Signage'],
  },
};
