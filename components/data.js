// All copy is velto's own. Photos: Unsplash (unsplash.com), bundled in public/img.
const I = id => `img/p-${id}.jpg`;
export const studio = {
  name: 'velto', city: 'Kyoto, Japan', tagline: 'Independent creative studio — Kyoto, Japan.',
  intro: 'We design brands that feel calm, crafted and alive — from the first sketch to the last pixel.',
  email: 'studio@velto.jp', phone: '+81 75 000 0000', address: '2-14 Gion, Higashiyama, Kyoto',
};
const base = [
  ['kaze-tea', 'Kaze Tea House', 'Food & Drink', 'Branding', 'Identity, Packaging, Website', 2026, ['1590422749897', '1578749556568', '1559056199', '1602874801007', '1565193566173'],
    'A 90-year-old tea house in Uji wanted to welcome a younger crowd without losing its quiet soul. We drew a brush-stroke mark from the family crest, designed washi-paper packaging and built an online shop that moves as slowly as a pour.'],
  ['atelier-noa', 'Atelier Noa', 'Accessories', 'Campaign', 'Art Direction, Photography, Website', 2026, ['1523275335684', '1491553895911', '1592921870789', '1600185365926', '1546868871'],
    'For Noa’s SS26 accessories line we art-directed a still-life campaign around light and shadow, then turned it into a scroll-driven lookbook where every product casts its own shadow.'],
  ['kumo-fragrance', 'KUMO Fragrance', 'Beauty', 'Branding', 'Identity, Bottle Design, Website', 2026, ['1587017539504', '1594035910387', '1608528577891', '1585386959984', '1602874801007'],
    'Three scents inspired by Kyoto weather — morning mist, summer rain, winter cedar. A cloud-soft identity, weighted glass bottles and a site you can almost smell.'],
  ['ame-skincare', 'Ame Skincare', 'Beauty', 'Packaging', 'Naming, Identity, Packaging', 2025, ['1571781926291', '1631729371254', '1625772452859', '1601049541289', '1620916566398'],
    'Ame means rain. We named the brand, built a system of soft gradients inspired by wet stone, and designed refillable bottles that are as pleasant to keep as to use.'],
  ['mori-living', 'Mori Living', 'Furniture', 'E-Commerce', 'Design, Development, 3D', 2025, ['1517705008128', '1503602642458', '1580480055273', '1532372320572', '1610701596007'],
    'A furniture maker from Hida. We photographed each piece against plain paper and built a store with 3D previews, so customers see the grain before they buy.'],
  ['tsuki-ceramics', 'Tsuki Ceramics', 'Craft', 'Website', 'Photography, Design, Development', 2025, ['1565193566173', '1610701596007', '1604147706283', '1578749556568', '1590422749897'],
    'A two-person pottery studio. A quiet portfolio and small shop where each bowl gets its own page, story and glaze notes — released in monthly “moons”.'],
  ['hoshi-records', 'HOSHI Records', 'Music', 'Campaign', 'Motion, Interactive, Website', 2024, ['1609081219090', '1583394838336', '1505740420928', '1572569511254', '1526170375885'],
    'An independent label for Tokyo night music. A motion identity, an audio-reactive website and a visual system that changes with every release.'],
  ['shizuku-bottles', 'Shizuku Bottles', 'Lifestyle', 'Product', 'Product Design, Identity, Website', 2024, ['1602143407151', '1556229010', '1608571423902', '1631729371254', '1559056199'],
    'Shizuku means droplet. Reusable bottles in muted mineral colours, with a launch site where each colour pours into the next.'],
];
export const works = base.map(([slug, title, industry, category, scope, year, ids, desc], i) => ({
  slug, title, industry, category, scope, year, desc, n: String(i + 1).padStart(2, '0'),
  image: I(ids[0]), gallery: ids.slice(1).map(I), client: title, duration: ['10 weeks', '14 weeks', '6 months'][i % 3],
}));
export const services = [
  ['brand', 'Brand Identity', 'Naming, strategy, logo and visual systems that hold up for decades.'],
  ['web', 'Websites & Digital', 'Editorial sites and stores, designed and engineered in-house.'],
  ['motion', 'Motion & Interactive', 'Animation, 3D and playful interactions that make brands feel alive.'],
  ['pack', 'Packaging & Print', 'Objects people keep — boxes, labels, books and signage.'],
];
export const stats = [[48, 'brands launched'], [12, 'people in the studio'], [6, 'years in Kyoto'], [9, 'countries served']];
export const steps = [
  ['Listen', 'We start with a slow week of interviews, visits and research.'],
  ['Shape', 'Ideas become sketches, then a clear direction we agree on together.'],
  ['Craft', 'Design and code happen side by side, refined until it feels effortless.'],
  ['Care', 'After launch we stay close — measuring, tuning and growing with you.'],
];
export const team = [
  ['Aiko Tanabe', 'Founder, Creative Director'], ['Kenji Morita', 'Design Lead'], ['Mei Sato', 'Technical Director'], ['Haru Ito', 'Motion Designer'],
];
export const clients = ['Kaze Tea House', 'Atelier Noa', 'KUMO Fragrance', 'Ame Skincare', 'Mori Living', 'Tsuki Ceramics', 'HOSHI Records', 'Shizuku Bottles'];
export const lab = [
  ['01', 'White Vessel', 'Still life, WebGL — 2026', '1612196808214'], ['02', 'Silk', 'Cloth simulation — 2026', '1619043518800'], ['03', 'Candle Light', 'Light study — 2026', '1603006905003'],
  ['04', 'Table', 'Ceramics, 3D — 2025', '1610701596061'], ['05', 'Seat', 'Form study — 2025', '1598300042247'], ['06', 'Corner', 'Interior, Motion — 2025', '1586023492125'],
].map(([n, title, tags, u]) => ({ n, title, tags, image: `img/p-${u}.jpg` }));
