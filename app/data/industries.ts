import type { ProductId } from "./products";

// Copy: reviews/industries.md (verbatim). Ids/anchors: DECISIONS.md §5.
export type IndustryId = "healthcare" | "education" | "commercial" | "food-service" | "industrial";
export interface Industry {
  id: IndustryId;
  /** Anchor id on /industries. */
  slug: string;
  name: string;
  description: string;
  /** "Products commonly installed" — each links to its product page. */
  productIds: ProductId[];
  primary: boolean;
  /** Curated project slugs shown on /industries (existing records only). */
  featuredProjectSlugs: readonly string[];
}

export const industries: Industry[] = [
  {
    id: "healthcare",
    slug: "healthcare",
    name: "Healthcare",
    description: "We specialize in architectural wall protection, hygienic cladding and specialty products for hospitals, urgent and primary care centres, long-term care facilities and other clinical environments. Our experience includes new construction, phased renovations and work within active healthcare facilities across British Columbia.",
    productIds: ["wall-protection", "hygienic-cladding", "frl-decorative", "stainless", "frp", "wet-wall", "architectural-specialties", "washroom"],
    primary: true,
    featuredProjectSlugs: [
      "port-moody-urgent-and-primary-care-center",
      "chilliwack-urgent-and-primary-care-center",
      "lions-gate-hospital-angiography-upgrade",
      "bc-cancer-agency-x-ray-room",
      "dtes",
    ],
  },
  {
    id: "education",
    slug: "education",
    name: "Education & Childcare",
    description: "We supply and install architectural wall protection, hygienic cladding and specialty products for elementary and secondary schools, post-secondary institutions and childcare facilities. Our products support durable, easy-to-maintain environments in corridors, classrooms, washrooms, laboratories, gymnasiums and other high-traffic spaces.",
    productIds: ["wall-protection", "frp", "frl-decorative", "hygienic-cladding", "stainless", "architectural-specialties", "washroom"],
    primary: false,
    featuredProjectSlugs: ["sd70-port-alberni-secondary-school", "tiny-hoppers-day-care", "bcit-cari-lab"],
  },
  {
    id: "commercial",
    slug: "commercial-public",
    name: "Commercial & Institutional",
    description: "We supply and install architectural wall protection, decorative finishes and specialty products for commercial buildings, government facilities, recreation centres, community facilities, retail environments and institutional buildings. Our products combine durability, functionality and architectural appearance for demanding public and commercial spaces.",
    productIds: ["wall-protection", "frl-decorative", "frp", "hygienic-cladding", "stainless", "architectural-specialties", "washroom"],
    primary: false,
    featuredProjectSlugs: ["101-6470-201-street", "capital-city-arcade", "enterprise-kelowna", "milano-penthouses"],
  },
  {
    id: "food-service",
    slug: "food-service",
    name: "Food Service & Commercial Kitchens",
    description: "We supply and install durable, moisture-resistant and easy-to-clean wall and ceiling finishes for restaurants, commercial kitchens, breweries, food preparation areas and food retail environments. Our product selection supports demanding cleaning practices, sanitation requirements and long-term durability.",
    productIds: ["frp", "stainless", "pvc-liner", "hygienic-cladding", "wall-protection", "frl-decorative", "washroom"],
    primary: false,
    featuredProjectSlugs: ["katsuya", "good-fortune-restaurant", "big-rock-urban-brewery", "craft-beer-market-kelowna"],
  },
  {
    id: "industrial",
    slug: "industrial-agricultural",
    name: "Industrial & Agricultural",
    description: "We supply and install durable wall and ceiling finishes for manufacturing facilities, pharmaceutical production, food processing, agricultural buildings, warehouses and other industrial environments. Our products are selected to address moisture exposure, frequent washdowns, sanitation, impact resistance and long-term maintenance requirements.",
    productIds: ["pvc-liner", "frp", "stainless", "hygienic-cladding", "wall-protection", "washroom"],
    primary: false,
    featuredProjectSlugs: ["csn-pharma", "breathe-medical-manufacturing", "bc-hops-co-white-paneling-brewery", "langley-cannabis-producer"],
  },
];

export const industryProjectsHref = (id: IndustryId) => `/projects?industry=${id}`;

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getIndustry(id: IndustryId): Industry {
  return industries.find((i) => i.id === id)!;
}
