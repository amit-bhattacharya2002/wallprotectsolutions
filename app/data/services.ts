// Service hierarchy and hub card copy: reviews/services.md §1, §3 (verbatim).
// URLs are unchanged from the original FRP service pages.
export const services = [
  {
    id: "installation",
    name: "Specialty Contracting & Installation",
    href: "/services/frp-installation",
    summary: "Coordinated delivery of wall protection, hygienic wall cladding and architectural specialty packages.",
    details: ["Site coordination", "Professional installation", "Phased construction"],
  },
  {
    id: "supply",
    name: "Product Supply & Procurement",
    href: "/services/frp-sales",
    summary: "Products and coordinated material packages sourced to suit specifications, applications and budgets.",
    details: ["Product sourcing", "Accessories and material packages", "Lead-time coordination"],
  },
  {
    id: "support",
    name: "Technical & Project Support",
    href: "/services/frp-service",
    summary: "Practical support for construction teams and facility operators, from preconstruction to ongoing maintenance.",
    details: ["Preconstruction and estimating", "Technical submittals and project coordination", "Long-term facility support"],
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];
export const service = (id: ServiceId) => services.find((s) => s.id === id)!;
