// Server-only: builds the public search index from the central data at build time
// (served statically by app/search-index.json/route.ts). Never import this from a
// "use client" module — it reads full records, including internal fields that the
// whitelist below drops.
//
// Rules (reviews/search.md §3; MASTER_PROMPT Phase 7):
// - Explicit field whitelist: title, url, type, summary, keywords.
// - Unconfirmed items are excluded regardless of NEXT_PUBLIC_SHOW_UNCONFIRMED.
// - No needsConfirmation notes, drafts / in-review articles, bid-board data or /search itself.

import { cities } from "@/app/data/cities";
import { getAllFAQItems, faqCategories, replacementSupportHref } from "@/app/data/faq";
import { getIndustry, industries } from "@/app/data/industries";
import { manufacturerHref, manufacturers } from "@/app/data/manufacturers";
import { featuredProjectSlugs } from "@/app/data/project-audit";
import { projects } from "@/app/data/projects";
import { product, products } from "@/app/data/products";
import { resourceArticles } from "@/app/data/resources";
import { services } from "@/app/data/services";
import { systemOverviews } from "@/app/data/system-overviews";
import type { SearchDoc, SearchIndex, SearchType } from "./types";

const isConfirmed = (item: { confirmed?: boolean }) => item.confirmed !== false;

function shorten(text: string, max = 170) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`;
}

function doc(type: SearchType, title: string, url: string, summary: string, keywords: (string | undefined)[] = []): SearchDoc {
  const unique = [...new Set(keywords.filter((k): k is string => Boolean(k && k.trim())).map((k) => k.trim()))];
  return { title, url, type, summary: shorten(summary), keywords: unique };
}

// Product keywords: items listed on each product page (system-overviews "includes"/"usedFor",
// and the washroom page's item list) plus the brands the page names. Application/space terms
// come from the same pages.
const washroomItems = ["Toilet partitions", "Grab bars", "Soap and paper dispensers", "Mirrors", "Hand dryers", "Waste receptacles", "Shower and washroom accessories"];

const productExtraKeywords: Record<string, string[]> = {
  "wall-protection": ["Acrovyn", "Construction Specialties", "C/S", "Inpro", "Ricochet", "corner guards", "crash rails", "wall guards", "handrails", "door and frame protection", "corridors"],
  "hygienic-cladding": ["Altro", "Altro Whiterock", "Whiterock", "Puraguard", "Tegulis", "True North", "showers", "kitchens", "washrooms"],
  "frl-decorative": ["FRL", "Fiber Reinforced Laminate", "Panolam", "Formica", "HardStop", "Marlite", "decorative panels"],
  stainless: ["stainless steel", "corner guards", "wall end caps", "kitchens"],
  frp: ["FRP", "Fibreglass Reinforced Plastic", "fiberglass", "ceiling panels", "adhesive", "trims", "mouldings", "sealants", "accessories", "replacement materials", "kitchens", "washrooms"],
  "wet-wall": ["Avonite", "solid surface", "showers", "washrooms"],
  "architectural-specialties": ["Division 10", "expansion joints", "entrance mats", "cubicle tracks", "cubicle curtain tracks"],
  washroom: washroomItems,
  "pvc-liner": ["PVC", "liner panels", "Octaform", "industrial", "agricultural", "food processing"],
};

function productDocs(): SearchDoc[] {
  return products.filter(isConfirmed).map((p) => {
    const overview = systemOverviews[p.route.split("/").pop() ?? ""];
    const overviewKeywords = overview && isConfirmed(overview) ? [...overview.includes, ...overview.usedFor] : [];
    return doc("product", p.name, p.route, p.description, [p.shortName, ...overviewKeywords, ...(productExtraKeywords[p.id] ?? [])]);
  });
}

// Approved product-focused descriptions: reviews/search.md §3.
const manufacturerSummaries: Record<string, string> = {
  "construction-specialties": "Acrovyn wall sheets, rails, guards and handrails.",
  inpro: "Rigid vinyl and decorative wall protection products, rails and guards.",
  altro: "Hygienic cladding products.",
  panolam: "FRP and FRL products.",
};

function manufacturerDocs(): SearchDoc[] {
  return manufacturers.filter(isConfirmed).map((m) => {
    const categories = m.productIds.map((id) => product(id).name);
    const summary = manufacturerSummaries[m.slug] ?? (m.products.length ? `${m.products.join(", ")}.` : `${categories.join(", ")}.`);
    return doc("manufacturer", m.name, manufacturerHref(m.slug), summary, [...m.products, ...categories]);
  });
}

function serviceDocs(): SearchDoc[] {
  return [
    ...services.map((s) => doc("service", s.name, s.href, s.summary, [...s.details])),
    doc("service", "Preconstruction Support", "/pre-construction", "Specification review, budgeting, product selection, submittals and coordination before installation.", ["pre-construction", "estimating", "budgeting", "submittals", "specifications"]),
    doc("service", "Replacement Materials & Maintenance Support", replacementSupportHref, "Help identifying existing products and sourcing replacement materials and components.", ["replacement", "replacement materials", "replacement parts", "repairs", "maintenance", "corner guards"]),
    doc("service", "Request a Quote", "/quote", "Submit project information, drawings and specifications to our estimating team for quotations.", ["quote", "quotation", "estimate", "pricing", "tender", "bid"]),
  ];
}

function projectDocs(): SearchDoc[] {
  return projects
    .filter((p) => isConfirmed(p) && p.status === "complete")
    .map((p) =>
      doc("project", p.title, `/projects/${p.slug}`, p.shortDescription, [
        p.facilityType,
        p.city,
        p.region,
        ...p.industries.map((id) => getIndustry(id).name),
        ...p.productCategories.map((id) => product(id).name),
        ...(p.manufacturerDetails ?? []),
        ...(p.areas ?? []),
      ]),
    );
}

function resourceDocs(): SearchDoc[] {
  return resourceArticles
    .filter((a) => (a.status ?? "published") === "published")
    .map((a) => doc("resource", a.title, `/resources/${a.slug}`, a.description, a.tags));
}

function faqDocs(): SearchDoc[] {
  const categoryOf = new Map(faqCategories.flatMap((c) => c.items.map((item) => [item.id, c.title] as const)));
  return getAllFAQItems()
    .filter(isConfirmed)
    .map((item) => doc("faq", item.question, `/faq#${item.id}`, item.answer, [categoryOf.get(item.id), "FAQ"]));
}

function areaDocs(): SearchDoc[] {
  return [
    doc("area", "Service Areas", "/city", "Communities we serve across British Columbia, organized by region.", ["service areas", "cities", "British Columbia", "BC", "locations"]),
    ...cities.filter(isConfirmed).map((c) =>
      doc("area", c.name, `/city/${c.slug}`, `Service area in ${c.region}, British Columbia.`, [c.region, `${c.name} BC`, "service area"]),
    ),
  ];
}

function pageDocs(): SearchDoc[] {
  return [
    doc("page", "Home", "/", "Wall protection, hygienic wall cladding and architectural specialty products for healthcare, institutional and commercial projects.", ["home"]),
    doc("page", "About", "/about", "Who we are, how we work and the teams we support.", ["about", "company", "team"]),
    doc("page", "Products", "/systems", "All nine product categories, from wall protection to washroom accessories and PVC liners.", ["products", "all products", "catalogue"]),
    doc("page", "Services", "/services", "Specialty contracting and installation, product supply and procurement, and technical and project support.", ["services", "installation", "supply", "support"]),
    doc("page", "Manufacturer Partners", "/manufacturers", "Manufacturers and suppliers we work with, organized by product category.", ["manufacturers", "brands", "suppliers", "partners"]),
    doc("page", "Projects", "/projects", "Completed projects searchable by industry, product, region and name.", ["projects", "portfolio", "case studies"]),
    doc("page", "Industries", "/industries", "Healthcare, education, commercial, food service and industrial facilities.", industries.map((i) => i.name)),
    ...industries.map((i) => doc("page", i.name, `/industries#${i.slug}`, i.description, ["industry", ...i.productIds.map((id) => product(id).name)])),
    doc("page", "Healthcare", "/healthcare", "Healthcare project experience across hospitals, primary care and community health facilities.", ["healthcare", "hospital", "clinic", "UPCC", "primary care", "utility rooms", "corridors"]),
    doc("page", "Why Wall Protection?", "/why-wall-protection", "Why facilities specify wall protection and how to choose the right products.", ["why wall protection", "benefits"]),
    doc("page", "Knowledge Centre", "/resources", "Articles on product selection and wall finishes for project teams.", ["knowledge centre", "resources", "articles", "guides"]),
    doc("page", "FAQ", "/faq", "Practical answers about products, project planning, installation, maintenance, repairs and replacement materials.", ["faq", "questions", ...faqCategories.map((c) => c.title)]),
    doc("page", "Contact", "/contact", "Contact our team about a project, products, replacement materials, or to request a site visit or consultation.", ["contact", "phone", "email", "site visit", "consultation", "measurement"]),
    doc("page", "Careers", "/careers", "Career paths and applications, including installer roles.", ["careers", "jobs", "installer", "apply"]),
    doc("page", "Privacy Policy", "/privacy-policy", "How information submitted through this website is collected and used.", ["privacy"]),
  ];
}

export function buildSearchIndex(): SearchIndex {
  const docs = [
    ...productDocs(),
    ...serviceDocs(),
    ...manufacturerDocs(),
    ...projectDocs(),
    ...resourceDocs(),
    ...faqDocs(),
    ...areaDocs(),
    ...pageDocs(),
  ].filter((d) => d.url !== "/search" && !d.url.startsWith("/search?"));

  const urls = new Set(docs.map((d) => d.url));
  const popular = [
    ...products.filter(isConfirmed).map((p) => p.route),
    ...services.map((s) => s.href),
    "/pre-construction",
  ].filter((url) => urls.has(url));
  const rotatingProjects = featuredProjectSlugs.map((slug) => `/projects/${slug}`).filter((url) => urls.has(url));

  return { docs, popular, rotatingProjects };
}
