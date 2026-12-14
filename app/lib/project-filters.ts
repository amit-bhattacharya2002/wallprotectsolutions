// Projects directory URL filters — shared by the server page and the client directory.
import { industries, type IndustryId } from "@/app/data/industries";
import { products, type ProductId } from "@/app/data/products";
import { regions } from "@/app/data/regions";

export type ViewMode = "grid" | "list";

export interface ProjectFilters {
  industry: IndustryId | "";
  product: ProductId | "";
  region: string;
  q: string;
  view: ViewMode;
  page: number;
}


/** Old section hashes (before Dec 2026) → industry filter. */
export const legacyHashIndustry: Record<string, IndustryId | ""> = {
  all: "",
  healthcare: "healthcare",
  education: "education",
  "food-beverage": "food-service",
  "special-projects": "",
  agriculture: "industrial",
};

export function parseProjectFilters(params: Record<string, string | string[] | undefined>): ProjectFilters {
  const one = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value ?? "").trim();
  };
  const industry = one("industry");
  const productId = one("product");
  const region = one("region");
  const page = Number.parseInt(one("page"), 10);
  return {
    industry: industries.some((i) => i.id === industry) ? (industry as IndustryId) : "",
    product: products.some((p) => p.id === productId) ? (productId as ProductId) : "",
    region: (regions as readonly string[]).includes(region) ? region : "",
    q: one("q").slice(0, 80),
    view: one("view") === "list" ? "list" : "grid",
    page: Number.isFinite(page) && page > 1 ? Math.min(page, 20) : 1,
  };
}

export function toQuery(filters: ProjectFilters) {
  const params = new URLSearchParams();
  if (filters.industry) params.set("industry", filters.industry);
  if (filters.product) params.set("product", filters.product);
  if (filters.region) params.set("region", filters.region);
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.view === "list") params.set("view", "list");
  if (filters.page > 1) params.set("page", String(filters.page));
  const query = params.toString();
  return query ? `/projects?${query}` : "/projects";
}

