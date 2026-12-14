/**
 * Curated projects per product page (reviews/products.md §8–15). Existing records only;
 * product scope on each is still to be verified by the owner.
 */
export const systemProjects = {
  "wall-protection": {
    name: "Wall Protection Products",
    slugs: [
      "dtes",
      "lions-gate-hospital-angiography-upgrade",
      "peace-arch",
      "port-moody-urgent-and-primary-care-center",
      "chilliwack-urgent-and-primary-care-center",
      "langley-urgent-and-primary-care-center",
      "bc-cancer-agency-x-ray-room",
    ],
  },
  "hygienic-wall-cladding": {
    name: "Hygienic Wall Cladding",
    slugs: [
      "chilliwack-urgent-and-primary-care-center",
      "port-moody-urgent-and-primary-care-center",
      "csn-pharma",
      "vgh-endoscopy",
      "peace-arch",
    ],
  },
  "frp-wall-systems": {
    name: "FRP Wall & Ceiling Panels",
    slugs: [
      "katsuya",
      "breathe-medical-manufacturing",
      "dtes",
      "csn-pharma",
    ],
  },
  "frl-decorative": {
    name: "FRL & Decorative Wall Panels",
    slugs: [
      "sd70-port-alberni-secondary-school",
      "langley-urgent-and-primary-care-center",
      "port-moody-urgent-and-primary-care-center",
      "dtes",
    ],
  },
  "pvc-liner": {
    name: "PVC Liner Systems",
    slugs: [
      "breathe-medical-manufacturing",
      "bc-hops-co-white-paneling-brewery",
      "langley-cannabis-producer",
      "big-rock-urban-brewery",
    ],
  },
  "wet-wall": {
    name: "Solid Surface Wet Wall Systems",
    slugs: [
      "chilliwack-urgent-and-primary-care-center",
      "port-moody-urgent-and-primary-care-center",
      "langley-urgent-and-primary-care-center",
      "surrey-newton-urgent-and-primary-care-centre",
      "peace-arch",
    ],
  },
  "architectural-specialties": {
    name: "Architectural Specialties",
    slugs: [
      "chilliwack-urgent-and-primary-care-center",
      "port-moody-urgent-and-primary-care-center",
      "lions-gate-hospital-angiography-upgrade",
      "bc-cancer-agency-x-ray-room",
    ],
  },
  "stainless-protection": {
    name: "Stainless Steel Wall Protection",
    slugs: [
      "bc-hops-co-stainless-steel-paneling-kiln-room",
      "csn-pharma",
      "katsuya",
      "hello-fresh-abbotsford-warehouse",
    ],
  },
} as const;

export type SystemProjectKey = keyof typeof systemProjects;
