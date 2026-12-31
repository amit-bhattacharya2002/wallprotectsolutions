import { products, type ProductId } from "./products";
import { isVisible, SHOW_UNCONFIRMED } from "../lib/visibility";

export interface Manufacturer {
  confirmed: boolean;
  productIds: ProductId[];
  slug: string;
  name: string;
  category: "wall-protection" | "hygienic-cladding" | "frp" | "frl-decorative" | "pvc-liner" | "wet-wall";
  relationship: string;
  products: string[];
  /** Product lines awaiting owner confirmation; shown only when SHOW_UNCONFIRMED. */
  unconfirmedProducts?: string[];
  /** Factual selection notes from reviews/manufacturer-details.md. No catalogue-wide performance claims. */
  notes?: string[];
  /** Manufacturer technical reference cited in the review. */
  reference?: { label: string; href: string };
  /** Manufacturer-specific summary for the detail page sidebar. Only facts already on the page or in reviews/manufacturer-details.md. */
  summary?: string;

  featured: boolean;
}

const records: Omit<Manufacturer, "productIds">[] = [
  // Wall Protection Products
  {
    slug: "construction-specialties",
    confirmed: true,
    name: "Construction Specialties (C/S)",
    category: "wall-protection",
    relationship: "BC Distributor",
    products: ["Acrovyn rigid sheets and decorative graphics, including Acrovyn by Design","Wall guards, crash rails and corner guards","Handrails","Door and frame protection","Specialty items: expansion joint covers, entrance mats and cubicle curtain tracks"],
    notes: ["Rigid sheets and decorative graphics are selected separately from guards, rails and door/frame protection.","Expansion joint covers, entrance mats and cubicle curtain tracks are specialty items coordinated as part of the same package where specified."],
    reference: { label: "C/S wall protection literature", href: "https://www.c-sgroup.com/resources/literature/wall-protection" },

    featured: true,
  },
  {
    slug: "inpro",
    confirmed: true,
    name: "Inpro",
    category: "wall-protection",
    relationship: "Supply & Installation",
    products: ["Sheet goods","Impact protection: crash rails, wall guards and corner guards","Handrails","Door and frame protection","Aspex graphics","Ricochet flexible decorative wall protection"],
    featured: true,
  },
  {
    slug: "ricochet",
    confirmed: true,
    name: "Ricochet",
    category: "wall-protection",
    relationship: "Part of the Inpro lineup",
    products: ["Flexible decorative wall protection"],

    featured: false,
  },
  // Hygienic Wall Cladding
  {
    slug: "altro",
    confirmed: true,
    name: "Altro",
    category: "hygienic-cladding",
    relationship: "Manufacturer-Trained and Approved Installer",
    products: ["Altro Whiterock — welded seams and thermoformed corners where specified","Altro Puraguard — trim-finished hygienic panels","Altro Tegulis — tile-effect panels with manufacturer-specific joint details"],
    notes: ["Whiterock is a welded hygienic wall cladding with thermoformed corners where specified.","Puraguard is trim-finished PVC wall cladding. It is not weldable.","Tegulis is a tile-effect panel with manufacturer-specific joint details."],
    reference: { label: "Altro Tegulis brochure", href: "https://www.altro.com/getmedia/08a7555f-a618-4a67-9275-f8ddb6f60383/Altro-Tegulis-Brochure_2025-WEB.pdf" },

    featured: true,
  },
  {
    slug: "true-north",
    confirmed: true,
    name: "True North Premium Wall Cladding",
    category: "hygienic-cladding",
    relationship: "Supply & Installation",
    products: ["Weldable and thermoformable hygienic wall cladding"],
    notes: ["A weldable and thermoformable hygienic cladding option, installed in accordance with the current manufacturer installation guide.","Any proposed alternative to a specified product requires project approval."],
    reference: { label: "True North wall cladding brochure", href: "https://truenorthlvt.com/wp-content/uploads/2022/09/True-North-Premium-Wall-Cladding-Canadian-Market-Brochure-v2022.pdf" },

    featured: false,
  },
  // FRP
  {
    slug: "valto",
    confirmed: true,
    name: "Valto (formerly Crane Composites)",
    category: "frp",
    relationship: "Supply & Installation",
    products: ["Glasbord","Varietex"],
    notes: ["Valto was formerly Crane Composites. Glasbord, Varietex and Sequentia are Valto brands.","Finish and product-specific technical data are confirmed against the project specification."],
    reference: { label: "Valto name-change notice", href: "https://valtoem.com/wp-content/uploads/VALTO-Name-Change-1.pdf" },
    featured: false,
  },
  {
    slug: "stabilit-graham",
    confirmed: true,
    name: "Stabilit / Graham",
    category: "frp",
    relationship: "Supply & Installation",
    products: ["Exceliner and Glasliner","Standard white smooth and pebbled FRP"],
    notes: ["Exceliner and Glasliner are the current Stabilit / Graham FRP lines.","Standard white smooth and pebbled finishes are common selections where offered."],
    reference: { label: "Stabilit technical resources", href: "https://www.stabilitamerica.com/downloads/" },

    featured: false,
  },
  {
    slug: "marlite",
    confirmed: true,
    name: "Marlite",
    category: "frp",
    relationship: "Supply & Installation",
    products: ["Standard FRP"],
    notes: ["Standard FRP for walls and ceilings.","Performance data is tied to the exact product line selected."],
    reference: { label: "Marlite FRP product brochure", href: "https://www.marlite.com/assets/TechDetails/Marlite_FRP_Panels_WallsthatWork.pdf" },
    unconfirmedProducts: ["Induro — laminate-faced FRP","Symmetrix — tile-effect finish","Artizan"],
    featured: false,
  },
  {
    slug: "nudo",
    confirmed: true,
    name: "Nudo",
    category: "frp",
    relationship: "Supply & Installation",
    products: ["FiberLite conventional FRP"],
    notes: ["FiberLite is a conventional FRP wall and ceiling panel."],
    reference: { label: "Nudo product resources", href: "https://www.nudo.com/resource-center/product-resources/" },
    featured: false,
  },
  // FRL / Decorative
  {
    slug: "panolam",
    confirmed: true,
    name: "Panolam Surface Systems",
    category: "frl-decorative",
    relationship: "Supply & Installation",
    products: ["FRL (Fiber Reinforced Laminate) wall panels — 400+ colour and pattern options","Traditional FRP wall panels"],
    notes: ["FRL means Fiber Reinforced Laminate. FRL, FRP and ordinary decorative HPL are separate products and are selected separately.","Sizes, finishes and availability are confirmed against product-specific data for each project."],
    reference: { label: "Panolam FRL technical bulletin", href: "https://panolam.com/wp-content/uploads/2017/09/FRLTechnical-Bulletin-9-20-17.pdf" },

    featured: true,
  },
  {
    slug: "formica",
    confirmed: true,
    name: "Formica",
    category: "frl-decorative",
    relationship: "Supply & Installation",
    products: ["HardStop Decorative Wall Protection Panels with a fibreglass core"],
    notes: ["HardStop panels sit in the FRL and decorative category; they are not presented as interchangeable with Panolam FRL.","Supply availability and project-specific alternatives are confirmed per project."],
    reference: { label: "Formica HardStop", href: "https://formica.com/en-ca/products/HARDSTOP" },
    featured: false,
  },
  // PVC Liner
  {
    slug: "octaform",
    confirmed: true,
    name: "Octaform",
    category: "pvc-liner",
    relationship: "Supply & Installation",
    products: ["QuickLiner — interlocking, mechanically fastened PVC liner profile"],
    notes: ["QuickLiner uses an interlocking, mechanically fastened profile. Trim and substrate compatibility follow the manufacturer installation instructions."],
    reference: { label: "Octaform QuickLiner installation guide", href: "https://www.octaform.com/wp-content/uploads/2023/12/Quick-Liner-Install-Guide.pdf" },
    featured: false,
  },
  {
    slug: "clean-16",
    confirmed: true,
    name: "Clean16",
    category: "pvc-liner",
    relationship: "Supply & Installation",
    products: ["Westman Steel CLEAN16 interlocking PVC wall and ceiling liner"],
    notes: ["Clean16 is Westman Steel’s interlocking PVC wall and ceiling liner, installed with its matching trims."],
    reference: { label: "Westman Steel CLEAN16", href: "https://westmansteel.com/products/clean16-liner/" },
    featured: false,
  },
  {
    slug: "ez-liner",
    confirmed: true,
    name: "EZ Liner",
    category: "pvc-liner",
    relationship: "Supply & Installation",
    products: ["Interlocking PVC liner with concealed mechanical fastening"],
    notes: ["An interlocking PVC liner with concealed mechanical fastening. Lengths and trims are confirmed per project."],
    reference: { label: "AmeriLux EZ Liner", href: "https://ameriluxinternational.com/our-products/pvc-panels/ez-liner/" },
    featured: false,
  },
  {
    slug: "ag-tuf",
    confirmed: true,
    name: "AG-TUF",
    category: "pvc-liner",
    relationship: "Supply & Installation",
    products: ["Palram AG-TUF corrugated PVC liner panels"],
    summary: "Corrugated PVC liner panels, distinct from flat-faced interlocking liner profiles.",
    notes: ["AG-TUF is a corrugated PVC liner profile, distinct from flat-faced interlocking liner products."],
    reference: { label: "Palram AG-TUF", href: "https://www.palram.com/product/ag-tuf/" },
    featured: false,
  },
  {
    slug: "delpro",
    confirmed: true,
    name: "DelPro",
    category: "pvc-liner",
    relationship: "Supply & Installation",
    products: ["DelPro 1238 and 1638 interlocking PVC wall and ceiling products"],
    notes: ["DelPro 1238 and 1638 are interlocking PVC wall and ceiling products; sizes supplied are confirmed per project."],
    reference: { label: "DelPro PVC wall and ceiling panels", href: "https://www.delpro1638.com/pvc-wall-and-ceiling-panels" },
    featured: false,
  },
  // Wet Wall
  {
    slug: "avonite",
    confirmed: true,
    name: "Avonite",
    category: "wet-wall",
    relationship: "Supply & Installation",
    products: ["Avonite Wet Wall solid surface"],
    notes: ["Avonite Wet Wall is a solid-surface system supplied and installed for showers and washrooms."],
    reference: { label: "Avonite Wet Wall", href: "https://aristechsurfaces.com/market/wellness/avonite/programs/wet-wall" },

    featured: false,
  },
];

// Copy: reviews/manufacturers.md §3–4 and reviews/manufacturer-details.md (Dec 11).
// Relationship badges: Supply & Installation unless a documented designation applies.
export const manufacturers: Manufacturer[] = records.filter(isVisible).map(({ unconfirmedProducts, ...record }) => ({
  ...record,
  unconfirmedProducts: SHOW_UNCONFIRMED ? unconfirmedProducts : undefined,
  products: SHOW_UNCONFIRMED && unconfirmedProducts ? [...record.products, ...unconfirmedProducts] : record.products,
  productIds: products.filter(p => p.manufacturers.some(slug => slug === record.slug)).map(p => p.id),
}));
export const proposedSuppliers = ["ASI", "Frost"].map(name => ({name, confirmed: false, productIds: ["washroom"]})).filter(isVisible);

export function getManufacturerBySlug(slug: string): Manufacturer | undefined {
  return manufacturers.find((m) => m.slug === slug);
}

export function getManufacturersByCategory(category: Manufacturer["category"]): Manufacturer[] {
  return manufacturers.filter((m) => m.category === category);
}

export function getFeaturedManufacturers(): Manufacturer[] {
  return manufacturers.filter((m) => m.featured);
}

/**
 * Manufacturers presented inside another manufacturer's page instead of having
 * their own route (Ricochet is part of the Inpro lineup).
 */
const sectionOf: Record<string, string> = { ricochet: "/wall-protection/manufacturers/inpro#ricochet" };

/** Canonical link for a manufacturer. Never points at a redirected route. */
export function manufacturerHref(slug: string): string {
  return sectionOf[slug] ?? `/wall-protection/manufacturers/${slug}`;
}

/** Manufacturers with their own detail page (used by routes and the sitemap). */
export const manufacturersWithPages = manufacturers.filter((m) => !(m.slug in sectionOf));
