// Client-safe search engine: typo-tolerant matching plus a synonyms map
// (reviews/search.md §3). Imports no site data — the index is loaded from
// /search-index.json, so nothing internal reaches the client bundle.

import { searchTypeLabels, searchTypeOrder, type SearchDoc, type SearchIndex, type SearchType } from "./types";

const STOP_WORDS = new Set(["a", "an", "and", "the", "of", "for", "in", "on", "with", "to", "my", "our", "is", "are", "or"]);

export function normalizeSearchValue(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Light plural stemming so "rails" finds "rail" and "guards" finds "guard". */
function stem(token: string) {
  if (token.length > 3 && token.endsWith("ies")) return `${token.slice(0, -3)}y`;
  if (token.length > 3 && token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

function tokens(value: string) {
  return normalizeSearchValue(value).split(" ").filter(Boolean).map(stem);
}

const phrase = (value: string) => tokens(value).join(" ");

// ── Synonyms ──────────────────────────────────────────────────────────────
// `match` phrases are written in singular form (queries are stemmed first).
// `expand` adds alternative queries; `boost` lifts specific destinations.
interface Synonym {
  match: string[];
  expand: string[];
  boost?: string[];
}

const SYNONYMS: Synonym[] = [
  { match: ["wall bumper", "bumper", "bumper guard", "bumper rail"], expand: ["crash rail", "wall guard"] },
  { match: ["shower panel", "shower wall", "shower surround", "shower"], expand: ["hygienic wall cladding", "wet wall"] },
  { match: ["bathroom partition", "washroom partition", "restroom partition", "bathroom stall", "toilet stall"], expand: ["toilet partition"] },
  { match: ["frp glue", "frp adhesive", "panel glue", "panel adhesive", "glue"], expand: ["adhesive", "installation"], boost: ["/systems/frp-wall-systems"] },
  {
    match: ["replacement corner guard", "corner guard replacement", "replace corner guard"],
    expand: ["corner guard", "replacement material"],
    boost: ["/contact?inquiry=replacement-materials", "/faq#replacement-materials", "/systems/wall-protection"],
  },
  {
    match: ["replacement part", "replacement panel", "replacement", "spare part"],
    expand: ["replacement material"],
    boost: ["/contact?inquiry=replacement-materials", "/faq#replacement-materials"],
  },
  { match: ["frl", "fiber reinforced laminate", "fibre reinforced laminate"], expand: ["frl", "panolam"] },
  { match: ["frp", "fiberglass", "fibreglass", "fiberglass reinforced plastic", "fibreglass reinforced plastic", "fiberglass panel", "fibreglass panel"], expand: ["frp"] },
  { match: ["acrovyn", "c s", "construction specialty"], expand: ["acrovyn", "construction specialties"] },
  { match: ["inpro", "in pro"], expand: ["inpro"] },
  { match: ["whiterock", "white rock", "altro whiterock", "altro white rock"], expand: ["altro whiterock"] },
  { match: ["puraguard", "pura guard"], expand: ["puraguard", "altro"] },
  { match: ["tegulis"], expand: ["tegulis", "altro"] },
  { match: ["true north", "truenorth"], expand: ["true north"] },
  {
    match: ["paper towel dispenser", "towel dispenser", "paper towel", "soap dispenser", "dispenser", "hand dryer", "grab bar"],
    expand: ["soap and paper dispenser", "washroom accessory"],
  },
  { match: ["bathroom accessory", "restroom accessory"], expand: ["washroom accessory"] },
  { match: ["corner protector", "corner bead"], expand: ["corner guard"] },
  { match: ["hand rail"], expand: ["handrail"] },
  { match: ["kick plate", "door protection"], expand: ["door and frame protection"] },
  { match: ["upcc", "urgent care"], expand: ["urgent and primary care", "upcc"] },
  { match: ["hygienic panel", "hospital wall panel", "sanitary wall panel", "hygienic cladding"], expand: ["hygienic wall cladding"] },
  { match: ["price", "pricing", "cost", "estimate", "tender", "bid", "quotation"], expand: ["quote"] },
  { match: ["job", "hiring", "employment", "work for you"], expand: ["career"] },
  { match: ["pvc panel", "pvc wall", "liner panel"], expand: ["pvc liner"] },
  { match: ["stainless steel", "metal wall protection"], expand: ["stainless"] },
].map((s) => ({ ...s, match: s.match.map(phrase), expand: s.expand.map(phrase) }));

// ── Prepared docs ─────────────────────────────────────────────────────────
interface Field {
  text: string;
  tokens: string[];
}

interface Prepared {
  doc: SearchDoc;
  title: Field;
  keywords: Field;
  summary: Field;
}

const field = (text: string): Field => {
  const t = tokens(text);
  return { text: t.join(" "), tokens: [...new Set(t)] };
};

const preparedCache = new WeakMap<SearchIndex, Prepared[]>();

function prepare(index: SearchIndex) {
  let prepared = preparedCache.get(index);
  if (!prepared) {
    prepared = index.docs.map((doc) => ({
      doc,
      title: field(doc.title),
      keywords: field(doc.keywords.join(" | ")),
      summary: field(doc.summary),
    }));
    preparedCache.set(index, prepared);
  }
  return prepared;
}

const typeWeight: Record<SearchType, number> = {
  product: 16,
  service: 14,
  manufacturer: 12,
  project: 10,
  resource: 9,
  faq: 8,
  area: 7,
  page: 6,
};

/** Damerau–Levenshtein (optimal string alignment) distance, capped at `max`+1. */
function editDistance(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const rows: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, rows[i - 2][j - 2] + 1);
      rows[i][j] = v;
      rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return max + 1;
  }
  return rows[a.length][b.length];
}

function termScore(term: string, f: Field, weight: number) {
  if (f.tokens.includes(term)) return weight;
  if (f.tokens.some((t) => t.startsWith(term))) return weight * 0.8;
  if (term.length >= 4) {
    const max = term.length >= 8 ? 2 : 1;
    if (f.tokens.some((t) => t.length >= 3 && editDistance(term, t, max) <= max)) return weight * 0.55;
  }
  return 0;
}

function scoreQuery(p: Prepared, query: string) {
  const terms = query.split(" ").filter((t) => t && !STOP_WORDS.has(t));
  if (terms.length === 0) return -1;

  let score = typeWeight[p.doc.type];
  for (const term of terms) {
    const best = Math.max(termScore(term, p.title, 24), termScore(term, p.keywords, 16), termScore(term, p.summary, 7));
    if (best === 0) return -1;
    score += best;
  }

  if (p.title.text === query) score += 150;
  else if (p.title.text.startsWith(query)) score += 80;
  else if (` ${p.title.text} `.includes(` ${query} `)) score += 55;
  if (` ${p.keywords.text} `.includes(` ${query} `)) score += 40;
  else if (p.summary.text.includes(query)) score += 14;
  return score;
}

function variantsFor(query: string) {
  const variants = [{ query, factor: 1 }];
  const boost = new Set<string>();
  const padded = ` ${query} `;
  for (const synonym of SYNONYMS) {
    const hit = synonym.match.find((m) => padded.includes(` ${m} `));
    if (!hit) continue;
    for (const expansion of synonym.expand) {
      const variant = padded.replace(` ${hit} `, ` ${expansion} `).trim();
      if (!variants.some((v) => v.query === variant)) variants.push({ query: variant, factor: 0.92 });
    }
    synonym.boost?.forEach((url) => boost.add(url));
  }
  return { variants, boost };
}

export interface SearchHit {
  doc: SearchDoc;
  score: number;
}

/** All matching docs, best first. Counts shown in the UI come from this full list. */
export function searchIndex(index: SearchIndex, rawQuery: string): SearchHit[] {
  const query = phrase(rawQuery);
  if (!query) return [];
  const { variants, boost } = variantsFor(query);

  const hits: SearchHit[] = [];
  for (const p of prepare(index)) {
    let score = -1;
    for (const v of variants) score = Math.max(score, scoreQuery(p, v.query) * v.factor);
    if (boost.has(p.doc.url)) score = Math.max(score, typeWeight[p.doc.type]) + 90;
    if (score >= 0) hits.push({ doc: p.doc, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
}

export function searchDocs(index: SearchIndex, query: string, limit?: number) {
  const docs = searchIndex(index, query).map((h) => h.doc);
  return limit ? docs.slice(0, limit) : docs;
}

/**
 * Curated initial view: "Popular Products & Services" plus two representative
 * projects that rotate per visit (`seed` in [0, 1)).
 */
export function popularDocs(index: SearchIndex, seed: number, projectCount = 2) {
  const byUrl = new Map(index.docs.map((d) => [d.url, d]));
  const pool = index.rotatingProjects;
  const start = pool.length ? Math.floor(seed * pool.length) : 0;
  const projectUrls = Array.from({ length: Math.min(projectCount, pool.length) }, (_, i) => pool[(start + i) % pool.length]);
  return [...index.popular, ...projectUrls].map((url) => byUrl.get(url)).filter((d): d is SearchDoc => Boolean(d));
}

export interface SearchGroupSection {
  type: SearchType;
  label: string;
  items: SearchDoc[];
}

/** Groups docs by type in display order. Each group keeps its full list so counts stay accurate. */
export function groupDocs(docs: SearchDoc[]): SearchGroupSection[] {
  return searchTypeOrder
    .map((type) => ({ type, label: searchTypeLabels[type], items: docs.filter((d) => d.type === type) }))
    .filter((section) => section.items.length > 0);
}
