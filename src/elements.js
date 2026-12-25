// Element lookup / filter helpers. Pure functions: pass the parsed
// data/elements.json array in, get results out. No DOM, no fetch.

export const CATEGORIES = [
  'alkali-metal', 'alkaline-earth-metal', 'transition-metal',
  'post-transition-metal', 'metalloid', 'nonmetal', 'halogen',
  'noble-gas', 'lanthanide', 'actinide',
];

export function byAtomicNumber(elements, z) {
  return elements.find((e) => e.atomicNumber === z) ?? null;
}

export function bySymbol(elements, symbol) {
  if (!symbol) return null;
  const s = String(symbol).trim().toLowerCase();
  return elements.find((e) => e.symbol.toLowerCase() === s) ?? null;
}

export function byCategory(elements, category) {
  if (!category || category === 'all') return [...elements];
  return elements.filter((e) => e.category === category);
}

/** Search by English name, Hindi name, symbol, or atomic number. */
export function searchElements(elements, query) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return [...elements];
  return elements.filter((e) =>
    e.nameEn.toLowerCase().includes(q) ||
    e.nameHi.includes(query.trim()) ||
    e.symbol.toLowerCase() === q ||
    String(e.atomicNumber) === q);
}

export function filterElements(elements, { query = '', category = 'all' } = {}) {
  return searchElements(byCategory(elements, category), query);
}
