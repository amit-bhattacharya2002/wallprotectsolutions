import { photo, type SitePhotoMeta } from "@/app/data/site-photos";
import { getProjectGallery } from "@/app/data/galleries";

export interface SystemOverviewContent {
  /** Overview eyebrow (product review copy). */
  eyebrow: string;
  /** Overview heading (product review copy). */
  name: string;
  summary: string;
  includes: string[];
  usedFor: string[];
  /** false = proposed copy awaiting owner approval (FRL, Wet Wall). */
  confirmed?: boolean;
  photo: SitePhotoMeta;
  projectHref: string;
}

function galleryCover(slug: string, alt: string, caption: string): SitePhotoMeta {
  const gallery = getProjectGallery(slug);
  const src = gallery?.cover ?? gallery?.images[0]?.src ?? "";
  return photo(src, alt, caption);
}

// Copy: reviews/products.md §8–15 with reviews/search.md §4–6 (newer) where they differ.
export const systemOverviews: Record<string, SystemOverviewContent> = {
  "wall-protection": {
    eyebrow: "FUNCTION MEETS DESIGN",
    name: "Protection that complements interior design",
    summary:
      "Wall protection products help protect interior surfaces from everyday wear and impacts while supporting the architectural design. Options include rigid wall sheets, decorative panels, rails, guards, handrails, and door and frame protection.",
    includes: [
      "Rigid wall sheets and panels",
      "Woodgrains and custom graphics",
      "Crash rails and wall guards",
      "Corner guards",
      "Handrails and combination rails",
      "Door and frame protection",
      "Wall end caps",
      "Column protection",
      "Flexible wall protection"
    ],
    usedFor: [],
    // TODO(photo): Retain the Port Moody UPCC photo only if it accurately shows the product identified (search.md §4).
    photo: galleryCover(
      "port-moody-urgent-and-primary-care-center",
      "Corridor wall protection at Port Moody Urgent and Primary Care Centre",
      "Port Moody UPCC",
    ),
    projectHref: "/projects/port-moody-urgent-and-primary-care-center",
  },
  "hygienic-wall-cladding": {
    eyebrow: "DESIGNED FOR DEMANDING ENVIRONMENTS",
    name: "Hygienic surfaces built for long-term performance",
    summary:
      "Hygienic wall cladding can be installed at partial or full wall height, depending on the application. Product selection considers cleaning requirements, moisture exposure, architectural intent, specifications, budget and maintenance.",
    includes: [
      "Heat-welded joints",
      "Thermoformed corners",
      "Trim-finished panels",
      "Sealed transitions",
      "Sink backsplashes",
      "Partial-height and full-height applications"
    ],
    usedFor: [],
    // TODO(photo): Retain VGH Endoscopy image if suitable; Beau to provide welded joints, thermoformed corners, hygienic shower/wet wall, Tegulis and representative installations.
    photo: galleryCover(
      "vgh-endoscopy",
      "Hygienic wall cladding in the VGH Endoscopy suite",
      "VGH Endoscopy",
    ),
    projectHref: "/projects/vgh-endoscopy",
  },
  "frp-wall-systems": {
    eyebrow: "DURABILITY & PRACTICAL PERFORMANCE",
    name: "Versatile wall and ceiling protection",
    summary:
      "FRP panels provide durable, washable surfaces for demanding environments. Available in smooth, textured and decorative finishes, FRP offers practical solutions for areas requiring moisture resistance, durability and ease of maintenance.",
    includes: [
      "Traditional smooth and textured FRP",
      "Decorative and patterned FRP",
      "Wall and ceiling panels",
      "Trims and mouldings",
      "Sealed joints and transitions"
    ],
    usedFor: [],
    // Lead photo: Katsuya gallery cover (kitchen installation photo chosen 15 Dec 2026 via photo-picker).
    photo: galleryCover(
      "katsuya",
      "FRP wall panels in the commercial kitchen at Katsuya",
      "Katsuya",
    ),
    projectHref: "/projects/katsuya",
  },
  "frl-decorative": {
    eyebrow: "FRL & DECORATIVE WALL PANELS",
    name: "Explore additional decorative wall finishes",
    summary:
      "FRL and decorative wall panels expand the architectural possibilities with an extensive selection of colours, woodgrains and patterns. Panolam FRL offers over 400 colour and pattern options.",
    includes: [
      "Panolam FRL (Fiber Reinforced Laminate)",
      "Formica HardStop"
    ],
    usedFor: [],
    confirmed: false,
    // TODO(photo): Owner action: choose confirmed FRL installations and relevant decorative finishes; verify project names and captions.
    photo: photo(
      "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/sd70-port-alberni-secondary-school-frl/cover.webp",
      "FRL wall panels in a corridor at SD70 Port Alberni Secondary School",
      "SD70 Port Alberni Secondary School",
    ),
    projectHref: "/projects/sd70-port-alberni-secondary-school",
  },
  "pvc-liner": {
    eyebrow: "PRACTICAL PERFORMANCE",
    name: "Wall and ceiling solutions for demanding environments",
    summary:
      "PVC liner panels provide practical, durable interior finishes for environments exposed to moisture, frequent cleaning and demanding operational conditions. Interlocking panel assemblies can be installed directly onto suitable framing or existing substrates, depending on manufacturer requirements.",
    includes: [
      "Interlocking wall and ceiling liners",
      "Direct-to-framing applications",
      "Trims, joints and transitions"
    ],
    usedFor: [],
    // TODO(photo): Prioritize Optimi and Castlerock photos; replace hero and 101–6470 201 Street photo with verified PVC liner installations.
    photo: galleryCover(
      "breathe-medical-manufacturing",
      "Washdown-capable wall systems at Breathe Medical Manufacturing",
      "Breathe Medical Manufacturing",
    ),
    projectHref: "/projects/breathe-medical-manufacturing",
  },
  "wet-wall": {
    eyebrow: "SOLID SURFACE WET WALL SYSTEMS",
    name: "Solid surface wet wall systems",
    summary:
      "Solid surface wet wall solutions for healthcare, institutional and commercial washrooms, showers and bathing areas, selected to meet project-specific design and maintenance requirements.",
    includes: [
      "Avonite Wet Walls"
    ],
    usedFor: [],
    confirmed: false,
    // TODO(photo): Owner action: supply relevant verified photos or manufacturer-approved images, and confirm projects actually using the specified solid surface system.
    photo: galleryCover(
      "surrey-newton-urgent-and-primary-care-centre",
      "Wet-area wall finishes at Surrey-Newton Urgent and Primary Care Centre",
      "Surrey-Newton UPCC",
    ),
    projectHref: "/projects/surrey-newton-urgent-and-primary-care-centre",
  },
  "architectural-specialties": {
    eyebrow: "SPECIALIZED ARCHITECTURAL PRODUCTS",
    name: "Coordinated solutions for complex construction projects",
    summary:
      "We work with contractors, architects and facility operators to deliver architectural specialty products that complement interior finishes, meet project specifications and support the operational requirements of each facility.",
    includes: [
      "Expansion Joint Covers",
      "Entrance Mat Systems",
      "Cubicle Curtain Tracks & Curtains",
      "Door & Frame Protection"
    ],
    usedFor: [],
    // TODO(photo): Replace hero and 101–6470 201 Street photos with specific specialty installations; obtain product images for each card. Verify Langley UPCC against actual product scope.
    photo: galleryCover(
      "langley-urgent-and-primary-care-center",
      "Interior protection package at Langley Urgent and Primary Care Centre",
      "Langley UPCC",
    ),
    projectHref: "/projects/langley-urgent-and-primary-care-center",
  },
  "stainless-protection": {
    eyebrow: "STAINLESS STEEL WALL PROTECTION",
    name: "Durability, hygiene and precision fabrication",
    summary:
      "Stainless steel wall protection provides durable, cleanable surfaces in demanding environments. We coordinate locally fabricated products to meet project specifications, architectural requirements and site conditions.",
    includes: [],
    usedFor: [],
    // TODO(photo): Prioritize Mission Hospital kitchen and CapU wall bumper photographs; verify other project photographs and captions.
    photo: galleryCover(
      "csn-pharma",
      "Installed wall protection at CSN Pharma",
      "CSN Pharma",
    ),
    projectHref: "/projects/csn-pharma",
  },
};
