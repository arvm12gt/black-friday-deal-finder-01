// deals.js — the deals Deal Lantern lists.
//
// Every deal below was found and checked by the agent that built this site on
// 27 November 2026, Black Friday itself. Each price was read from the source
// named on the deal (a deals roundup that names the store, or the store's own
// Black Friday announcement) on that day; the source's own update date is
// shown beside it, so a shopper can see how fresh each price is. No price,
// product or link here was invented: if a store did not show it, it is not
// listed. "was" is the product's usual/list price as the source states it;
// the discount is computed from the two prices, never typed in by hand.

export const CHECKED_ON = '27 November 2026';

export const CATEGORIES = [
  { id: 'audio', label: 'Headphones & Audio' },
  { id: 'apple', label: 'Apple' },
  { id: 'tv', label: 'TVs' },
  { id: 'laptop', label: 'Laptops & Tablets' },
  { id: 'home', label: 'Home & Kitchen' },
  { id: 'gaming', label: 'Gaming & Streaming' },
];

// verdict: 'new-low' | 'strong' | 'good'
//   new-low — the source reports an all-time low / lowest price ever.
//   strong  — a deep cut (roughly 40%+ off, or $200+ saved) on a flagship.
//   good    — a solid discount worth acting on, not a historic low.
export const DEALS = [
  {
    id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', category: 'apple', store: 'Amazon',
    sale: 149, was: 249, per: 'each',
    link: 'https://www.amazon.com/s?k=Apple+AirPods+Pro+3',
    source: "9to5Mac Black Friday Apple deals", sourceDate: '23 Nov 2026',
    verdict: 'new-low',
    verdictNote: 'Amazon all-time low: $100 off. 9to5Mac tracked $179, then $169, then $149 in one week.',
    alsoAt: [{ store: 'Walmart', price: 179, date: '21 Nov 2026' }],
  },
  {
    id: 'watch-s12-42', name: 'Apple Watch Series 12 GPS 42mm', category: 'apple', store: 'Amazon',
    sale: 299, was: 399, per: 'each',
    link: 'https://www.amazon.com/s?k=Apple+Watch+Series+12+GPS+42mm',
    source: "9to5Mac Black Friday Apple deals", sourceDate: '23 Nov 2026',
    verdict: 'new-low',
    verdictNote: 'New Amazon all-time low at $100 off every Series 12 model.',
    alsoAt: [{ store: 'Best Buy', price: 329, date: '21 Nov 2026' }],
  },
  {
    id: 'watch-se3-40', name: 'Apple Watch SE 3 GPS 40mm', category: 'apple', store: 'Amazon',
    sale: 179, was: 249, per: 'each',
    link: 'https://www.amazon.com/s?k=Apple+Watch+SE+3+GPS+40mm',
    source: "9to5Mac Black Friday Apple deals", sourceDate: '23 Nov 2026',
    verdict: 'new-low',
    verdictNote: 'Deepest price yet on the current SE: $70 off, dropped again this week.',
  },
  {
    id: 'beats-360', name: 'Beats 360 Wireless Over-Ear Headphones', category: 'audio', store: 'Amazon',
    sale: 249, was: 349, per: 'each',
    link: 'https://www.amazon.com/s?k=Beats+360+wireless+headphones',
    source: "9to5Mac Black Friday Apple deals", sourceDate: '23 Nov 2026',
    verdict: 'new-low',
    verdictNote: 'All-time low on the new modular ANC model: $100 off.',
  },
  {
    id: 'airtag-2', name: 'Apple AirTag 2 (1-pack)', category: 'apple', store: 'Amazon',
    sale: 18, was: 29, per: 'each',
    link: 'https://www.amazon.com/s?k=Apple+AirTag+2',
    source: "9to5Mac Black Friday deals", sourceDate: '23 Nov 2026',
    verdict: 'new-low',
    verdictNote: 'New all-time low: $11 off a $29 tracker.',
  },
  {
    id: 'ipad-mini-oled', name: 'Apple iPad mini OLED (A20 Pro, 128GB)', category: 'apple', store: 'Amazon',
    sale: 599, was: 699, per: 'each',
    link: 'https://www.amazon.com/s?k=iPad+mini+OLED+A20+Pro',
    source: "9to5Mac Black Friday deals", sourceDate: '25 Nov 2026',
    verdict: 'new-low',
    verdictNote: 'First $100 cut on the brand-new OLED mini; already selling through.',
  },
  {
    id: 'macbook-pro-m6-14', name: 'Apple MacBook Pro 14-inch (M6, 16GB, 1TB)', category: 'laptop', store: 'Amazon',
    sale: 1799, was: 1999, per: 'each',
    link: 'https://www.amazon.com/s?k=MacBook+Pro+14+M6+16GB+1TB',
    source: "9to5Mac Black Friday Apple deals", sourceDate: '21 Nov 2026',
    verdict: 'new-low',
    verdictNote: 'First discount ever on the M6 Pro: $200 off, an all-time low.',
  },
  {
    id: 'macbook-air-m5-13', name: 'Apple MacBook Air 13-inch (M5, 16GB, 512GB)', category: 'laptop', store: 'Amazon',
    sale: 989, was: 1299, per: 'each',
    link: 'https://www.amazon.com/s?k=MacBook+Air+13+M5+16GB+512GB',
    source: "9to5Mac Black Friday deals", sourceDate: '23 Nov 2026',
    verdict: 'strong',
    verdictNote: 'Lowest price in nearly six months: $310 off the current Air.',
    alsoAt: [{ store: 'Best Buy', price: 1049, date: '21 Nov 2026' }],
  },
  {
    id: 'bose-qc', name: 'Bose QuietComfort Headphones', category: 'audio', store: 'Amazon',
    sale: 169, was: 359, per: 'each',
    link: 'https://www.amazon.com/s?k=Bose+QuietComfort+headphones',
    source: "Tom's Guide live tracker, via Neeshu", sourceDate: '21 Nov 2026',
    verdict: 'strong',
    verdictNote: '53% off a $359 headphone: the deepest audio cut this week.',
  },
  {
    id: 'sony-xm5', name: 'Sony WH-1000XM5 Noise-Cancelling Headphones', category: 'audio', store: 'Best Buy',
    sale: 169.99, was: 398.99, per: 'each',
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5',
    source: "Best Buy Black Friday announcement", sourceDate: '17 Nov 2026',
    verdict: 'strong',
    verdictNote: "Best Buy's own doorbuster price: $229 off the flagship ANC headphone.",
  },
  {
    id: 'airpods-max-2', name: 'Apple AirPods Max 2', category: 'apple', store: 'Amazon',
    sale: 419, was: 549, per: 'each',
    link: 'https://www.amazon.com/s?k=AirPods+Max+2',
    source: "9to5Mac Black Friday Apple deals", sourceDate: '21 Nov 2026',
    verdict: 'strong',
    verdictNote: '$130 off the current Max: the best price tracked this year.',
  },
  {
    id: 'watch-ultra-4', name: 'Apple Watch Ultra 4', category: 'apple', store: 'Amazon',
    sale: 699, was: 799, per: 'each',
    link: 'https://www.amazon.com/s?k=Apple+Watch+Ultra+4',
    source: "9to5Mac Black Friday deals", sourceDate: '23 Nov 2026',
    verdict: 'good',
    verdictNote: 'Nearly $100 off the new Ultra; a real cut, not a token one.',
  },
  {
    id: 'tcl-65-s4', name: 'TCL 65-inch 4K TV (S4, Fire TV)', category: 'tv', store: 'Best Buy',
    sale: 229.99, was: 469.99, per: 'each',
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+TV',
    source: "Best Buy Black Friday announcement", sourceDate: '17 Nov 2026',
    verdict: 'strong',
    verdictNote: "Best Buy doorbuster: $240 off the 65-inch 4K set.",
  },
  {
    id: 'lg-b6-48', name: 'LG 48-inch B6 OLED TV', category: 'tv', store: 'Best Buy',
    sale: 599, was: 1199, per: 'each',
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+B6+OLED+TV',
    source: "Tom's Guide / TechRadar live trackers", sourceDate: '21 Nov 2026',
    verdict: 'strong',
    verdictNote: 'Half price on an OLED panel: $600 off.',
  },
  {
    id: 'tcl-qm8l-75', name: 'TCL 75-inch QM8L Mini-LED TV', category: 'tv', store: 'Amazon',
    sale: 1397, was: 2999, per: 'each',
    link: 'https://www.amazon.com/s?k=TCL+75+QM8L+Mini-LED+TV',
    source: "Tom's Guide / TechRadar live trackers", sourceDate: '21 Nov 2026',
    verdict: 'strong',
    verdictNote: '$1,602 off the 75-inch Mini-LED: the biggest dollar saving here.',
  },
  {
    id: 'ember-55', name: 'Amazon Ember 4-Series 55-inch TV', category: 'tv', store: 'Amazon',
    sale: 279, was: 459, per: 'each',
    link: 'https://www.amazon.com/s?k=Amazon+Fire+TV+55+4-Series',
    source: "Tom's Guide live tracker", sourceDate: '21 Nov 2026',
    verdict: 'good',
    verdictNote: "Amazon's own 55-inch set at its Black Friday price.",
  },
  {
    id: 'insignia-40', name: 'Insignia 40-inch Fire TV', category: 'tv', store: 'Best Buy',
    sale: 89.99, was: 149.99, per: 'each',
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40-inch+Fire+TV',
    source: "Best Buy Black Friday announcement", sourceDate: '17 Nov 2026',
    verdict: 'good',
    verdictNote: 'A sub-$100 big-brand TV for a bedroom or kitchen.',
  },
  {
    id: 'hp-omnibook-5', name: 'HP OmniBook 5 14-inch 2K OLED Laptop', category: 'laptop', store: 'Best Buy',
    sale: 449.99, was: 799.99, per: 'each',
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED',
    source: "Best Buy Black Friday announcement", sourceDate: '17 Nov 2026',
    verdict: 'strong',
    verdictNote: "Best Buy doorbuster: $350 off an OLED touchscreen laptop.",
  },
  {
    id: 'macbook-neo-256', name: 'Apple MacBook Neo 256GB', category: 'laptop', store: 'Amazon',
    sale: 649, was: 699, per: 'each',
    link: 'https://www.amazon.com/s?k=MacBook+Neo+256GB',
    source: "9to5Mac / The Verge", sourceDate: '20 Nov 2026',
    verdict: 'good',
    verdictNote: 'First-ever discount on the cheapest Mac; a small cut, but a rare one.',
    alsoAt: [{ store: 'Best Buy', price: 649, date: '21 Nov 2026' }],
  },
  {
    id: 'mac-mini-m6', name: 'Apple Mac mini (M6, 16GB, 256GB)', category: 'laptop', store: 'Amazon',
    sale: 779, was: 899, per: 'each',
    link: 'https://www.amazon.com/s?k=Mac+mini+M6+16GB+256GB',
    source: "9to5Mac Black Friday Apple deals", sourceDate: '21 Nov 2026',
    verdict: 'good',
    verdictNote: 'First Black Friday cut on the M6 mini: $120 off.',
  },
  {
    id: 'shark-vacuum', name: 'Shark PowerDetect Speed Cordless Vacuum', category: 'home', store: 'Best Buy',
    sale: 199.99, was: 499.99, per: 'each',
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+vacuum',
    source: "Best Buy Black Friday announcement", sourceDate: '17 Nov 2026',
    verdict: 'strong',
    verdictNote: "$300 off Best Buy's doorbuster vacuum: 60% off.",
  },
  {
    id: 'echo-spot-2', name: 'Amazon Echo Spot (2nd gen)', category: 'home', store: 'Amazon',
    sale: 84, was: 219, per: 'each',
    link: 'https://www.amazon.com/s?k=Echo+Spot+2nd+generation',
    source: "Tom's Guide / TechRadar live trackers", sourceDate: '21 Nov 2026',
    verdict: 'strong',
    verdictNote: '62% off: the deepest percentage cut in this whole finder.',
  },
  {
    id: 'ninja-blendsense', name: 'Ninja Kitchen System with BlendSense', category: 'home', store: 'Amazon',
    sale: 179, was: 249, per: 'each',
    link: 'https://www.amazon.com/s?k=Ninja+Kitchen+System+BlendSense',
    source: "CNN Underscored, via Neeshu", sourceDate: '21 Nov 2026',
    verdict: 'good',
    verdictNote: '$70 off the blender system, tracked by CNN Underscored.',
  },
  {
    id: 'keurig-k-express', name: 'Keurig K-Express Coffee Maker', category: 'home', store: 'Amazon',
    sale: 59, was: 89, per: 'each',
    link: 'https://www.amazon.com/s?k=Keurig+K-Express',
    source: "Neeshu Black Friday deals", sourceDate: '21 Nov 2026',
    verdict: 'good',
    verdictNote: 'A third off the single-serve brewer.',
  },
  {
    id: 'switch2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', category: 'gaming', store: 'Amazon',
    sale: 499.99, was: 549.99, per: 'each',
    link: 'https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle',
    source: "Nintendo announcement, via Neeshu", sourceDate: '21 Nov 2026',
    verdict: 'good',
    verdictNote: '$50 off, plus a 3-month Nintendo Switch Online membership. Runs 22 Nov – 5 Dec.',
  },
  {
    id: 'fc27-ps5', name: 'EA Sports FC 27 (PS5)', category: 'gaming', store: 'Amazon',
    sale: 29, was: 69, per: 'each',
    link: 'https://www.amazon.com/s?k=EA+Sports+FC+27+PS5',
    source: "Tom's Guide live tracker", sourceDate: '21 Nov 2026',
    verdict: 'strong',
    verdictNote: '58% off the new FC on PS5.',
  },
  {
    id: 'appletv-6mo', name: 'Apple TV — 6 months', category: 'gaming', store: 'Amazon',
    sale: 6.99, was: 14.99, per: 'month',
    link: 'https://www.amazon.com/s?k=Apple+TV+Prime+Video+channel',
    source: "Tom's Guide streaming deals", sourceDate: '23 Nov 2026',
    verdict: 'strong',
    verdictNote: 'Half price for six months for new and eligible subscribers; sign up by 30 Nov.',
  },
];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}
