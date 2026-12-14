// Public search index shape (reviews/search.md §3; MASTER_PROMPT Phase 7).
// Only these whitelisted fields are ever written to /search-index.json.

export type SearchType =
  | "product"
  | "service"
  | "manufacturer"
  | "project"
  | "resource"
  | "faq"
  | "area"
  | "page";

export interface SearchDoc {
  title: string;
  url: string;
  type: SearchType;
  summary: string;
  keywords: string[];
}

export interface SearchIndex {
  docs: SearchDoc[];
  /** URLs for the curated "Popular Products & Services" view, in order. */
  popular: string[];
  /** Representative project URLs; the initial view rotates through these. */
  rotatingProjects: string[];
}

/** Display order of result groups. */
export const searchTypeOrder: SearchType[] = [
  "product",
  "service",
  "manufacturer",
  "project",
  "resource",
  "faq",
  "area",
  "page",
];

export const searchTypeLabels: Record<SearchType, string> = {
  product: "Products",
  service: "Services",
  manufacturer: "Manufacturers",
  project: "Projects",
  resource: "Knowledge Centre",
  faq: "FAQ",
  area: "Service Areas",
  page: "Pages",
};

/** Singular badge shown on each result card. */
export const searchTypeBadges: Record<SearchType, string> = {
  product: "Product",
  service: "Service",
  manufacturer: "Manufacturer",
  project: "Project",
  resource: "Knowledge Centre",
  faq: "FAQ",
  area: "Service Area",
  page: "Page",
};

export const SEARCH_INDEX_URL = "/search-index.json";
