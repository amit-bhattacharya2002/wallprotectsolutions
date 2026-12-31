import { legacyProjects } from "./legacy-projects";
import { featuredProjectSlugs, projectAudit } from "./project-audit";
import type { IndustryId } from "./industries";
import type { ProductId } from "./products";
import { regions } from "./regions";
import { isVisible } from "../lib/visibility";

/**
 * Source records (original content + photos). Scripts in /scripts edit covers in this file and in
 * legacy-projects.ts by slug, so the raw shape stays. Public code uses `projects` (below), which
 * applies reviews/projects.md via project-audit.ts.
 */
interface SourceProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  /** Empty string when project photos are not yet published. */
  image: string;
  gallery?: string[];
  signature?: boolean;
  details: {
    location?: string;
    year?: string;
    finish?: string;
    industry?: string;
    rooms?: string[];
    squareFootage?: string;
    duration?: string;
    products?: string[];
  };
}

/** Featured hero on homepage projects section */
export const HOMEPAGE_FEATURED_SLUG = "dtes";

/** Three cards below featured on homepage */
export const HOMEPAGE_PROJECT_SLUGS = [
  "chilliwack-urgent-and-primary-care-center",
  "katsuya",
  "langley-urgent-and-primary-care-center",
] as const;

const sourceProjects: SourceProject[] = [
  {
    slug: "101-6470-201-street",
    title: "101-6470 201 Street",
    category: "Special Projects",
    description: "Interior wall protection package for a commercial build-out in Langley.",
    fullDescription:
      "Wall protection, FRP, and related interior systems supplied and installed for a commercial project at 101-6470 201 Street. Scope included coordinated submittals, product selection, and installation sequencing with the general contractor.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/101-6470-201-street/036.webp",
    details: {
      location: "Langley, BC",
      products: ["FRP Panels", "Wall Protection Products", "Division Bars"],
    },
  },
  {
    slug: "breathe-medical-manufacturing",
    title: "Breathe Medical Manufacturing",
    category: "Healthcare",
    description: "Medical manufacturing facility wall protection meeting strict sanitary requirements.",
    fullDescription:
      "FRP and hygienic wall systems installed throughout Breathe Medical Manufacturing production areas. The scope supports sanitary, easy-to-clean surfaces required in medical device and healthcare-related manufacturing environments.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/breathe-medical-manufacturing/cover.webp",
    details: {
      location: "Lower Mainland, BC",
      products: ["FRP", "Sealed Corners"],
    },
  },
  {
    slug: "chilliwack-urgent-and-primary-care-center",
    title: "Chilliwack Urgent and Primary Care Center",
    category: "Healthcare",
    description: "Full wall protection scope for a Fraser Health Urgent and Primary Care Centre.",
    fullDescription:
      "Comprehensive wall protection, hygienic cladding, and FRP installation for the Chilliwack Urgent and Primary Care Center. Work included examination rooms, corridors, and high-traffic clinical areas coordinated with health authority requirements and phased construction.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/chilliwack-urgent-and-primary-care-center/090.webp",
    details: {
      location: "Chilliwack, BC",
      products: ["FRP", "Wall Protection Products", "Hygienic Cladding"],
    },
  },
  {
    slug: "csn-pharma",
    title: "CSN Pharma",
    category: "Healthcare",
    description: "Pharmaceutical facility wall protection for controlled production environments.",
    fullDescription:
      "Wall protection and FRP systems for CSN Pharma, supporting sanitary, durable surfaces in pharmaceutical production and support areas. Installation coordinated around facility operations and clean-environment requirements.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/csn-pharma/cover.webp",
    details: {
      location: "British Columbia",
      products: ["FRP Panels", "Hygienic Wall Systems", "Sealed Joints"],
    },
  },
  {
    slug: "dtes",
    title: "Lily’s Community Health Centre",
    category: "Healthcare",
    signature: true,
    description: "Comprehensive supply and installation of decorative and impact-resistant wall protection, handrails and specialty protective finishes throughout a community healthcare facility in Vancouver’s Downtown Eastside.",
    fullDescription:
      "At Lily’s Community Health Centre in Vancouver’s Downtown Eastside, we supplied and installed Acrovyn in woodgrain and solid colours, HRB-4C handrails, SSM corner guards and 16-gauge Type 304 stainless steel corner protection. The package also included Inpro Continuum, Ricochet flexible wall protection and FRP wall panels.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/dtes/028.webp",
    details: {
      location: "Vancouver, BC",
      products: ["Acrovyn", "HRB-4C handrails", "SSM corner guards", "Stainless steel corner protection", "Inpro Continuum", "Inpro Ricochet", "FRP wall panels"],
    },
  },
  {
    slug: "katsuya",
    title: "Katsuya",
    category: "Food & Beverage",
    description: "Full FRP wall protection package for a high-end restaurant build-out.",
    fullDescription:
      "Complete FRP wall protection installation for Katsuya, covering kitchen, prep, and back-of-house areas. The project required coordinated submittals, product selection, and installation sequencing to meet food-service sanitary standards while maintaining the design intent of the restaurant interior.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/katsuya/001.webp",
    details: {
      location: "Metro Vancouver, BC",
      products: ["FRP Panels", "Division Bars", "Inside Corners"],
    },
  },
  {
    slug: "langley-urgent-and-primary-care-center",
    title: "Langley Urgent and Primary Care Center",
    category: "Healthcare",
    description: "Wall protection and hygienic cladding for a Langley UPCC facility.",
    fullDescription:
      "Supply and install of Wall Protection Products, hygienic cladding, and FRP panels for the Langley Urgent and Primary Care Center. Scope covered clinical corridors, treatment areas, and back-of-house spaces built to healthcare facility standards.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/langley-urgent-and-primary-care-center/cover.webp",
    details: {
      location: "Langley, BC",
      products: ["FRP", "Wall Protection Products", "Impact-Resistant Panels"],
    },
  },
  {
    slug: "lions-gate-hospital-angiography-upgrade",
    title: "Lions Gate Hospital Angiography Upgrade",
    category: "Healthcare",
    description: "Wall protection for Lions Gate Hospital angiography suite upgrade.",
    fullDescription:
      "Interior wall protection and FRP installation supporting the Lions Gate Hospital angiography upgrade. Work was coordinated within an active hospital environment with attention to clinical standards, access constraints, and infection-control requirements.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/lions-gate-hospital-angiography-upgrade/cover.webp",
    details: {
      location: "North Vancouver, BC",
      products: ["FRP", "Wall Protection Products", "Hygienic Cladding"],
    },
  },
  {
    slug: "port-moody-urgent-and-primary-care-center",
    title: "Port Moody Urgent and Primary Care Center",
    category: "Healthcare",
    description: "Full interior protection package for a Port Moody UPCC.",
    fullDescription:
      "Wall protection, hygienic cladding, and FRP systems for the Port Moody Urgent and Primary Care Center. Installation included high-traffic corridors, clinical rooms, and support areas aligned with Fraser Health facility standards.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/port-moody-urgent-and-primary-care-center/053.webp",
    details: {
      location: "Port Moody, BC",
      products: ["FRP", "Wall Protection Products", "Hygienic Cladding"],
    },
  },
  {
    slug: "sd70-port-alberni-secondary-school",
    title: "SD70 - Port Alberni Secondary School",
    category: "Education",
    description: "FIBO and FRL wall protection for Port Alberni Secondary School.",
    fullDescription:
      "Combined FIBO and FRL wall protection scope at Port Alberni Secondary School for School District 70. The project includes durable FIBO protection for high-traffic corridors and support spaces, plus FRL decorative wall panels for public-facing school interiors.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/sd70-port-alberni-secondary-school-fibo/cover.webp",
    details: {
      location: "Port Alberni, BC",
      products: ["FIBO Wall Protection", "FRL Decorative Panels", "Impact-Resistant Panels", "Corner Guards"],
    },
  },
  {
    slug: "surrey-newton-urgent-and-primary-care-centre",
    title: "Surrey-Newton Urgent and Primary Care Centre",
    category: "Healthcare",
    description: "Healthcare wall protection for the Surrey-Newton UPCC.",
    fullDescription:
      "Comprehensive wall protection and hygienic cladding for the Surrey-Newton Urgent and Primary Care Centre. Work spanned clinical treatment areas, staff spaces, and public corridors within a new urgent and primary care facility.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/surrey-newton-urgent-and-primary-care-centre/cover.webp",
    details: {
      location: "Surrey, BC",
      products: ["FRP", "Wall Protection Products", "Hygienic Cladding"],
    },
  },
  {
    slug: "vgh-endoscopy",
    title: "VGH Endoscopy",
    category: "Healthcare",
    description: "Wall protection for Vancouver General Hospital endoscopy suite work.",
    fullDescription:
      "FRP and hygienic wall protection installed for VGH endoscopy suite upgrades. The scope supports sanitary, cleanable surfaces required in procedural healthcare environments within an operating hospital.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/vgh-endoscopy/cover.webp?v=20260907",
    details: {
      location: "Vancouver, BC",
      products: ["FRP", "Hygienic Wall Cladding"],
    },
  },
  {
    slug: "peace-arch",
    title: "Peace Arch Hospital",
    category: "Healthcare",
    description: "FRP and wet-area wall systems for patient showers and clinical interiors at Peace Arch Hospital.",
    fullDescription:
      "Supply and installation of hygienic wall panels, wet-area finishes, and stainless door protection for patient showers and adjacent clinical spaces at Peace Arch Hospital in White Rock. The work supports accessible, washdown-capable rooms in an active hospital environment.",
    image: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/peace-arch/cover.webp",
    details: {
      location: "White Rock, BC",
      products: ["FRP Panels", "Wet Wall Systems", "Stainless Door Protection"],
    },
  },
  ...(legacyProjects as SourceProject[]),
];

export type ProjectStatus = "complete" | "in-progress" | "awarded";

export interface Project {
  /** Existing route; never changes. */
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  industries: IndustryId[];
  facilityType: string;
  /** Municipality; empty when unknown. */
  city: string;
  /** One of app/data/regions.ts, or empty when unknown. */
  region: string;
  status: ProjectStatus;
  statusExplicit: boolean;
  year?: string;
  gc?: string;
  productCategories: ProductId[];
  manufacturerDetails?: string[];
  finish?: string;
  areas?: string[];
  /** Confirmed building/project statistics; never financial values. */
  metrics?: { label: string; value: string }[];
  featured?: boolean;
  signature?: boolean;
  photos: { cover: string; gallery: string[] };
  /** Internal only — never rendered or indexed. */
  needsConfirmation: string[];
  confirmed: boolean;
}

/** Region for a municipality (cities.ts names and a few common aliases). */
const regionByCity: Record<string, string> = {
  Abbotsford: "Fraser Valley", Aldergrove: "Fraser Valley", Burnaby: "Metro Vancouver", Chilliwack: "Fraser Valley",
  Delta: "Metro Vancouver", Kelowna: "Okanagan", Langley: "Fraser Valley", "Maple Ridge": "Metro Vancouver",
  "New Westminster": "Metro Vancouver", "North Vancouver": "Metro Vancouver", "Port Alberni": "Vancouver Island",
  "Port Moody": "Metro Vancouver", Richmond: "Metro Vancouver", Sidney: "Vancouver Island", Sooke: "Vancouver Island",
  Surrey: "Metro Vancouver", Tofino: "Vancouver Island", Vancouver: "Metro Vancouver", Victoria: "Vancouver Island",
  "West Vancouver": "Metro Vancouver", "White Rock": "Metro Vancouver",
};

const cityAliases: Record<string, string> = { "South Vancouver": "Vancouver", "South Surrey": "Surrey" };

function cityFromLocation(location?: string) {
  const parts = (location ?? "").split(",").map((part) => part.trim()).filter((part) => part && part !== "BC");
  const place = parts[parts.length - 1] ?? "";
  if (!place || place === "British Columbia" || place === "Lower Mainland" || place === "Metro Vancouver") return "";
  return cityAliases[place] ?? place;
}

const titleCase = (value: string) => value.replace(/\b([a-z])/g, (m) => m.toUpperCase());

function toProject(source: SourceProject): Project {
  const audit = projectAudit[source.slug];
  if (!audit) throw new Error(`projects: no audit entry for "${source.slug}" (app/data/project-audit.ts)`);
  const city = audit.city ?? cityFromLocation(source.details.location);
  const region = audit.region ?? regionByCity[city] ?? "";
  if (region && !(regions as readonly string[]).includes(region)) throw new Error(`projects: unknown region "${region}"`);
  const finish = audit.finish === null ? undefined : audit.finish ?? source.details.finish;
  return {
    slug: source.slug,
    title: audit.title ?? source.title,
    shortDescription: audit.shortDescription ?? source.description,
    overview: audit.overview ?? source.fullDescription,
    industries: audit.industries,
    facilityType: audit.facilityType,
    city,
    region,
    status: audit.status ?? "complete",
    statusExplicit: audit.status !== undefined,
    year: audit.hideYear ? undefined : source.details.year,
    gc: audit.gc,
    productCategories: audit.products,
    manufacturerDetails: audit.manufacturerDetails,
    finish,
    areas: audit.areas ?? source.details.rooms?.map(titleCase),
    metrics: audit.metrics && isVisible(audit.metrics) ? audit.metrics.items : undefined,
    featured: (featuredProjectSlugs as readonly string[]).includes(source.slug),
    signature: source.signature,
    photos: { cover: source.image, gallery: source.gallery ?? [] },
    needsConfirmation: audit.confirm ?? [],
    confirmed: true,
  };
}

export const projects: Project[] = sourceProjects.map(toProject).filter(isVisible);

/** Featured projects in DECISIONS.md §6 order. */
export const featuredProjects: Project[] = featuredProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));

export { projectIndustryLabel, projectLocation, projectProductNames, type PublicProject } from "../lib/project-display";
import type { PublicProject } from "../lib/project-display";

/** Strip internal fields before passing records to client components. */
export function toPublicProject(project: Project): PublicProject {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { needsConfirmation, confirmed, ...rest } = project;
  return rest;
}

/** Projects related by shared industry, facility type and products; excludes the current record. */
export function relatedProjects(project: Project, limit = 3): Project[] {
  return projects
    .filter((other) => other.slug !== project.slug)
    .map((other) => {
      const industry = other.industries.filter((id) => project.industries.includes(id)).length * 3;
      const products = other.productCategories.filter((id) => project.productCategories.includes(id)).length * 2;
      const facility = other.facilityType === project.facilityType ? 2 : 0;
      return { other, score: industry + products + facility + (other.featured ? 0.5 : 0) };
    })
    .filter((entry) => entry.score >= 3)
    .sort((a, b) => b.score - a.score || a.other.title.localeCompare(b.other.title))
    .slice(0, limit)
    .map((entry) => entry.other);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getHomepageFeaturedProject(): Project | undefined {
  return getProjectBySlug(HOMEPAGE_FEATURED_SLUG);
}

export function getHomepageProjects(): Project[] {
  return HOMEPAGE_PROJECT_SLUGS.map((slug) => getProjectBySlug(slug)).filter(
    (p): p is Project => p !== undefined
  );
}

export function getProjectsBySlugs(slugs: readonly string[]): Project[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is Project => p !== undefined);
}
