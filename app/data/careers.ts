// Career paths and installer scope — reviews/careers.md §2 (verbatim). Career paths are not vacancies.
import { products } from "./products";

export const careerPaths = [
  { id: "installers-field", title: "Installers & Field Personnel", description: "Hands-on installation of architectural wall protection, hygienic cladding and architectural specialties. See expanded scope below." },
  { id: "project-management", title: "Project Management", description: "Coordinate project delivery, scheduling, procurement, field execution and client relationships." },
  { id: "project-coordinators", title: "Project Coordinators", description: "Support documentation, material coordination, project schedules and field teams." },
  { id: "estimators", title: "Estimators", description: "Review drawings and specifications, quantify scope and prepare pricing." },
  { id: "sales-business-development", title: "Sales & Business Development", description: "Build customer and manufacturer relationships, support product inquiries and develop opportunities." },
  { id: "warehouse-logistics", title: "Warehouse & Logistics", description: "Coordinate inventory, receiving, material handling, packing and project shipments." },
] as const;

export const installerScope = [
  "Architectural wall and door protection, handrails, crash rails, corner guards and wall guards.",
  "Hygienic wall cladding, FRP and FRL/decorative panels, stainless steel protection, wet wall systems.",
  "Toilet and washroom partitions, commercial washroom accessories, cubicle curtain tracks and curtains.",
  "Expansion joint covers, entrance mats and other architectural specialties.",
];

/** Multi-select options for installer experience (the nine product categories plus open options). */
export const installerExperienceOptions = [...products.map((p) => p.name), "Other", "No direct experience — willing to learn"];
