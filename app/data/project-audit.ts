// Per-record audit — reviews/projects.md §3 (48 rows) and §4 (Lily's). Applied by app/data/projects.ts.
// Definite changes are applied here (industry, facility type, renames, product categories, removal of
// grade/compliance/speculative statements). Anything the audit says to "confirm"/"verify" keeps the
// current fact and is listed in `confirm` (→ needsConfirmation, never rendered publicly).
// Suspected duplicates are NOT merged (11/19, 26/27, 44/48) — see the implementation report. 22/35 (Conair
// flight-simulator room) were merged into abbotsford-airport on 15 Dec 2026.
import type { IndustryId } from "./industries";
import type { ProductId } from "./products";

export interface ProjectAudit {
  title?: string;
  shortDescription?: string;
  overview?: string;
  industries: IndustryId[];
  facilityType: string;
  /** Municipality; omit to derive from the record's location. Empty string when unknown. */
  city?: string;
  /** Region when the city is not in cities.ts. */
  region?: string;
  products: ProductId[];
  /** Manufacturer / product / installation detail (secondary to product categories). */
  manufacturerDetails?: string[];
  areas?: string[];
  /** Replaces the record's finish (e.g. when a trim was recorded as the finish). */
  finish?: string | null;
  metrics?: { confirmed: boolean; items: { label: string; value: string }[] };
  gc?: string;
  status?: "complete" | "in-progress" | "awarded";
  /** Hide an unverified year. */
  hideYear?: boolean;
  confirm?: string[];
}

export const projectAudit: Record<string, ProjectAudit> = {
  // 01
  "101-6470-201-street": {
    industries: ["commercial"],
    facilityType: "Commercial build-out",
    products: ["frp", "wall-protection"],
    manufacturerDetails: ["Division bars (installation detail)"],
    confirm: ["Building/facility name, scope and image", "Actual FRP and wall protection products", "If the space is clinical, change industry to Healthcare"],
  },
  // 02
  "breathe-medical-manufacturing": {
    shortDescription: "Wall finishes for production areas in a medical device manufacturing facility.",
    overview:
      "FRP and related wall finishes installed throughout production areas at Breathe Medical Manufacturing, a medical device manufacturing facility.",
    industries: ["industrial"],
    facilityType: "Medical device manufacturing",
    city: "",
    region: "Metro Vancouver",
    products: ["frp"],
    confirm: ["Actual FRP / PVC liner / hygienic cladding products installed", "Municipality (recorded as Lower Mainland)"],
  },
  // 03
  "chilliwack-urgent-and-primary-care-center": {
    title: "Chilliwack Urgent and Primary Care Centre",
    shortDescription: "Wall protection scope for a Fraser Health Urgent and Primary Care Centre.",
    overview:
      "Wall protection, hygienic cladding and FRP installation for the Chilliwack Urgent and Primary Care Centre. Work included examination rooms, corridors and high-traffic clinical areas, coordinated with phased construction.",
    industries: ["healthcare"],
    facilityType: "Urgent and primary care centre",
    products: ["wall-protection", "hygienic-cladding", "frp"],
    confirm: ["Actual FRL, Acrovyn, hygienic cladding, FRP and other products", "GC and areas", "Original installation vs phase 2"],
  },
  // 04
  "csn-pharma": {
    shortDescription: "Wall finishes for pharmaceutical production and support areas.",
    overview:
      "Wall protection and FRP for CSN Pharma's pharmaceutical production and support areas, with installation coordinated around facility operations.",
    industries: ["industrial"],
    facilityType: "Pharmaceutical manufacturing",
    city: "",
    products: ["frp", "hygienic-cladding"],
    confirm: ["FRP, hygienic cladding and stainless scope", "Municipality"],
  },
  // 05 — §4 Lily's (verbatim title, short description, overview and metrics)
  dtes: {
    title: "Lily’s Community Health Centre / VCH DTES",
    shortDescription:
      "Comprehensive architectural wall protection package for a community healthcare facility.",
    overview:
      "Lily’s Community Health Centre serves Vancouver’s Downtown Eastside community. Our architectural wall protection package extended across rooms of varying functions, washrooms and extensive corridors. The project combined decorative finishes, impact protection and hygienic wall cladding.",
    industries: ["healthcare"],
    facilityType: "Community health centre",
    products: ["wall-protection", "stainless", "frp"],
    manufacturerDetails: [
      "Acrovyn in woodgrain and solid colours",
      "HRB-4C handrails",
      "SSM corner guards",
      "16-gauge Type 304 stainless steel corner protection",
      "Inpro Continuum",
      "Inpro Ricochet flexible wall protection",
      "FRP wall panels",
    ],
    metrics: { confirmed: false, items: [
      { label: "Floors", value: "2" },
      { label: "Facility area", value: "Approximately 50,000 sq. ft." },
      { label: "Rooms", value: "100+" },
      { label: "Washrooms", value: "Approximately 20–30" },
      { label: "Corridors", value: "Approximately 1,000–1,500 linear ft." },
    ] },
    hideYear: true,
    confirm: ["Actual products (Whiterock, wet walls, specialties, FRL vs FRP)", "Project completion date"],
  },
  // 06
  katsuya: {
    shortDescription: "FRP wall panel package for a restaurant build-out.",
    overview:
      "FRP installation for Katsuya covering kitchen, prep and back-of-house areas. The project required coordinated submittals, product selection and installation sequencing while maintaining the design intent of the restaurant interior.",
    industries: ["food-service"],
    facilityType: "Restaurant kitchen",
    city: "",
    region: "Metro Vancouver",
    products: ["frp"],
    manufacturerDetails: ["Division bars and inside corners (installation trims)"],
    areas: ["Kitchen", "Prep", "Back-of-house"],
    confirm: ["Kitchen / prep / back-of-house scope", "Stainless protection", "Municipality"],
  },
  // 07
  "langley-urgent-and-primary-care-center": {
    title: "Langley Urgent and Primary Care Centre",
    shortDescription: "Wall protection and FRP for a Langley Urgent and Primary Care Centre.",
    overview:
      "Supply and installation of wall protection products, hygienic cladding and FRP panels for the Langley Urgent and Primary Care Centre. Scope covered clinical corridors, treatment areas and back-of-house spaces.",
    industries: ["healthcare"],
    facilityType: "Urgent and primary care centre",
    products: ["wall-protection", "frp"],
    confirm: ["Wall protection, FRL, hygienic cladding and FRP products (add Hygienic Wall Cladding tag if installed)"],
  },
  // 08
  "lions-gate-hospital-angiography-upgrade": {
    shortDescription: "Wall protection for the Lions Gate Hospital angiography suite upgrade.",
    overview:
      "Interior wall protection and FRP installation supporting the Lions Gate Hospital angiography upgrade. Work was coordinated within an active hospital environment, with attention to access constraints and infection prevention and control requirements.",
    industries: ["healthcare"],
    facilityType: "Hospital — angiography suite",
    products: ["wall-protection", "hygienic-cladding", "frp"],
    confirm: ["Actual hygienic, decorative, wall protection and FRP products", "Suite detail and GC"],
  },
  // 09
  "port-moody-urgent-and-primary-care-center": {
    title: "Port Moody Urgent and Primary Care Centre",
    shortDescription: "Interior wall protection package for the Port Moody Urgent and Primary Care Centre.",
    overview:
      "Wall protection, hygienic cladding and FRP for the Port Moody Urgent and Primary Care Centre. Installation included high-traffic corridors, clinical rooms and support areas.",
    industries: ["healthcare"],
    facilityType: "Urgent and primary care centre",
    products: ["wall-protection", "hygienic-cladding", "frp"],
    confirm: ["Decorative FRL and other actual products", "Scope and GC"],
  },
  // 10
  "sd70-port-alberni-secondary-school": {
    title: "SD70 – Port Alberni Secondary School",
    industries: ["education"],
    facilityType: "Secondary school",
    products: ["frl-decorative", "wall-protection"],
    manufacturerDetails: ["FIBO wall protection (historical product)", "FRL decorative panels", "Corner guards"],
    confirm: ["FIBO and FRL scope", "Room types, impact products and corner guards"],
  },
  // 11
  "surrey-newton-urgent-and-primary-care-centre": {
    industries: ["healthcare"],
    facilityType: "Urgent and primary care centre",
    products: ["wall-protection", "hygienic-cladding", "frp"],
    confirm: ["Actual product scope", "Whether the Fraser Health Authority UPCC record (Surrey) is the same facility or another phase"],
  },
  // 12
  "vgh-endoscopy": {
    title: "Vancouver General Hospital – Endoscopy",
    shortDescription: "Wall finishes for endoscopy suite work at Vancouver General Hospital.",
    overview:
      "FRP and hygienic wall cladding installed for endoscopy suite upgrades at Vancouver General Hospital, within an operating hospital.",
    industries: ["healthcare"],
    facilityType: "Hospital — endoscopy suite",
    products: ["hygienic-cladding", "frp"],
    confirm: ["Welded hygienic cladding, FRP and other products", "Whether 2027 work is a separate phase"],
  },
  // 13
  "peace-arch": {
    shortDescription: "FRP, wet-area wall finishes and stainless door protection for patient showers at Peace Arch Hospital.",
    overview:
      "Supply and installation of wall panels, wet-area finishes and stainless steel door protection for patient showers and adjacent clinical spaces at Peace Arch Hospital in White Rock, in an active hospital environment.",
    industries: ["healthcare"],
    facilityType: "Hospital — patient showers",
    products: ["frp", "wet-wall", "stainless"],
    confirm: ["Department / phase shown in the shower photos", "Wet-area product, FRP and stainless door protection", "Level 4 Telemetry as a separate record if distinct"],
  },
  // 14
  "bc-cancer-agency-x-ray-room": {
    industries: ["healthcare"],
    facilityType: "Diagnostic imaging",
    products: ["wall-protection", "stainless"],
    manufacturerDetails: ["Acrovyn 4000 wall panels", "16-gauge stainless steel corner guards"],
    confirm: ["Finish / colour code"],
  },
  // 15
  "hello-fresh-abbotsford-warehouse": {
    title: "HelloFresh Abbotsford Warehouse",
    shortDescription: "White Graham Exceliner FRP in meal-preparation, storage and refrigerated rooms at HelloFresh Abbotsford.",
    overview:
      "Bright white Graham Exceliner FRP panels lining meal-preparation, storage and refrigerated room walls at the HelloFresh facility in Abbotsford, giving washable wall surfaces for food handling.",
    industries: ["food-service", "industrial"],
    facilityType: "Food preparation and distribution facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["FRP and stainless scope", "Class C rating (removed until verified)"],
  },
  // 16
  "enterprise-kelowna": {
    industries: ["commercial", "industrial"],
    facilityType: "Vehicle service garage",
    products: ["pvc-liner"],
    manufacturerDetails: ["Octaform QuickLiner, 3/8-inch"],
  },
  // 17
  "enterprise-richmond": {
    industries: ["commercial", "industrial"],
    facilityType: "Vehicle service garage",
    products: ["pvc-liner"],
    manufacturerDetails: ["Octaform QuickLiner, 3/8-inch"],
    confirm: ["Scope"],
  },
  // 18
  "south-vancouver-medical-clinic-primacy": {
    title: "Primacy Medical Clinic – South Vancouver",
    overview:
      "FRP panels installed throughout the Marine Drive Primacy walk-in medical clinic in South Vancouver, giving a durable, cleanable wall finish in a high-traffic clinic.",
    industries: ["healthcare"],
    facilityType: "Medical clinic",
    city: "Vancouver",
    products: ["frp"],
    confirm: ["Formal clinic name", "FRP product"],
  },
  // 19
  "fraser-health-authority-urgent-and-primary-care-center": {
    title: "Fraser Health Authority – Urgent and Primary Care Centre",
    industries: ["healthcare"],
    facilityType: "Urgent and primary care centre",
    products: ["frl-decorative"],
    manufacturerDetails: ["Panolam FRL (Fiber Reinforced Laminate)", "Clear anodized aluminum trims"],
    finish: null,
    confirm: ["Precise clinic and phase", "Possible duplicate of Surrey-Newton UPCC"],
  },
  // 20
  "crunch-fitness": {
    industries: ["commercial"],
    facilityType: "Fitness centre",
    city: "Surrey",
    products: ["wall-protection"],
    manufacturerDetails: ["Acrovyn wall protection", "Brushed-nickel finishing trims"],
  },
  // 21
  "langley-cannabis-producer": {
    overview:
      "White Graham pebbled FRP panels in cultivation, curing and drying rooms for a cannabis producer in Langley, selected for the moisture and washdown associated with production.",
    industries: ["industrial"],
    facilityType: "Cannabis cultivation facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Location and rooms"],
  },
  // 22
  // 23
  "cora-breakfast-restaurant": {
    industries: ["food-service"],
    facilityType: "Restaurant kitchen",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
  },
  // 24
  "bcit-cari-lab": {
    overview:
      "Panolam FRL (Fiber Reinforced Laminate) panels installed in BCIT’s Centre for Applied Research and Innovation (CARI) laboratory in Burnaby.",
    industries: ["education"],
    facilityType: "Research laboratory",
    products: ["frl-decorative"],
    manufacturerDetails: ["Panolam FRL"],
    confirm: ["Chemical / temperature performance requirement (removed until verified)", "Project installation image"],
  },
  // 25
  "houwellings-delta": {
    title: "Houweling’s Farm – Delta",
    shortDescription: "Graham Exceliner FRP at Houweling’s Farm in Delta — corridors, kitchen, garment rooms and shipping.",
    overview:
      "Graham Exceliner FRP installed at Houweling’s Farm in Delta. Coverage included corridors, kitchen, garment rooms, break room, shipping and storage.",
    industries: ["industrial"],
    facilityType: "Agricultural facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner, 0.09-inch"],
    confirm: ["Title", "Thickness and finish", "Class C rating (removed until verified)"],
  },
  // 26
  "bc-hops-co-white-paneling-brewery": {
    title: "BC Hops Co – White Panelling – Brewery",
    industries: ["industrial", "food-service"],
    facilityType: "Hops processing facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Facility type: hops processing vs brewery", "Relationship to the BC Hops kiln-room stainless record"],
  },
  // 27
  "bc-hops-co-stainless-steel-paneling-kiln-room": {
    title: "BC Hops Co – Stainless Steel Panelling – Kiln Room",
    overview:
      "18-gauge stainless steel wall panels with custom metalwork in the BC Hops Co kiln room in Abbotsford, mechanically fastened to block wall.",
    industries: ["industrial", "food-service"],
    facilityType: "Hops kiln room",
    products: ["stainless"],
    manufacturerDetails: ["18-gauge stainless steel panels", "Custom metalwork"],
    confirm: ["18-gauge, kiln temperature and fastening"],
  },
  // 28
  "cannabis-cultivation-facility-curing-and-drying-room": {
    industries: ["industrial"],
    facilityType: "Cannabis cultivation facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner, 0.09-inch"],
    confirm: ["Lead photo showing the installation"],
  },
  // 29
  "abbotsford-cannabis-cultivation-rooms": {
    overview: "FRP panels installed across cannabis cultivation rooms in Abbotsford, with a finish suited to a moist growing environment.",
    industries: ["industrial"],
    facilityType: "Cannabis cultivation facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Installed area"],
  },
  // 30
  "good-fortune-restaurant": {
    industries: ["food-service"],
    facilityType: "Restaurant kitchen",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: [],
  },
  // 31
  "tim-hortons-41st-victoria": {
    industries: ["food-service"],
    facilityType: "Restaurant",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: [],
  },
  // 32
  "starbucks-fraser-hwy": {
    title: "Starbucks – Fraser Highway, Aldergrove",
    industries: ["food-service"],
    facilityType: "Café",
    city: "Aldergrove",
    region: "Fraser Valley",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Installation photo (current lead is a generic barista image)"],
  },
  // 33
  "tofino-wilderness-resort": {
    industries: ["food-service", "commercial"],
    facilityType: "Resort kitchen",
    region: "Vancouver Island",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Two kitchen phases and water access"],
  },
  // 34
  "ross-place-retirement-residence": {
    industries: ["healthcare", "food-service"],
    facilityType: "Senior-living kitchen",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
  },
  // 35
  // Merged with record 22 (Flight Simulator Room, same Conair hydraulic room; 4 shared photos), confirmed 15 Dec 2026.
  // /projects/flight-simulator-room 308-redirects here (next.config.ts). Copy combines both existing records.
  "abbotsford-airport": {
    title: "Conair – Flight Simulator Hydraulic Room",
    shortDescription: "Graham white smooth FRP in the hydraulic room at Conair’s flight-simulator training facility at Abbotsford Airport.",
    overview:
      "Graham white smooth FRP installed in the hydraulic room at Conair’s flight-simulator training facility at Abbotsford Airport. The room supports aerial firefighting simulator training and needed wall protection that can take equipment use without a painted finish.",
    industries: ["industrial", "education"],
    facilityType: "Flight simulator hydraulic room",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    areas: ["Equipment Room", "Hydraulic Room"],
  },
  // 36
  "tim-hortons-sooke": {
    industries: ["food-service"],
    facilityType: "Restaurant",
    region: "Vancouver Island",
    products: ["frp"],
    manufacturerDetails: ["Crane Composites FRP, WHITE 85 pebbled"],
  },
  // 37
  "capital-city-arcade": {
    industries: ["commercial"],
    facilityType: "Arcade games room",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: [],
  },
  // 38
  "7-seas-fish-co-ltd": {
    shortDescription: "Graham white smooth FRP in packing, receiving, shipping and work rooms at a Richmond seafood processor.",
    overview:
      "Graham white smooth FRP at Seven Seas Fish Co. in Richmond, covering packing, receiving, shipping and work rooms in a seafood processing facility.",
    industries: ["industrial", "food-service"],
    facilityType: "Seafood processing facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Company name", "Actual FRP product"],
  },
  // 39
  "big-rock-urban-brewery": {
    industries: ["food-service", "industrial"],
    facilityType: "Brewery production areas",
    products: ["frp"],
    manufacturerDetails: ["Crane Composites Glasbord, ivory pebbled"],
    confirm: ["Room names (distillation / kiln)", "Whether PVC liner was also installed"],
  },
  // 40
  "tiny-hoppers-day-care": {
    industries: ["education"],
    facilityType: "Childcare facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Utility-room installation photo (current lead is classroom stock)"],
  },
  // 41
  "montanas-kitchen": {
    shortDescription: "Crane Composites white pebbled FRP in the commercial kitchen at Montana’s, Park Royal.",
    overview: "Crane Composites white pebbled FRP in the commercial kitchen at Montana’s in Park Royal, West Vancouver.",
    industries: ["food-service"],
    facilityType: "Restaurant kitchen",
    city: "West Vancouver",
    products: ["frp"],
    manufacturerDetails: ["Crane Composites FRP"],
    confirm: ["2016 date and company attribution"],
  },
  // 42
  "milestones-kitchen": {
    overview: "Crane Composites white pebbled FRP in a Milestones restaurant kitchen in Delta.",
    industries: ["food-service"],
    facilityType: "Restaurant kitchen",
    products: ["frp"],
    manufacturerDetails: ["Crane Composites FRP"],
    confirm: ["2016 date and company attribution"],
  },
  // 43
  "milano-penthouses": {
    industries: ["commercial"],
    facilityType: "Multi-residential",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["FRP bathroom / shower details", "Installation image"],
  },
  // 44
  "five-west-hastings": {
    industries: ["commercial"],
    facilityType: "Multi-residential (social housing)",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Residential / social housing scope (31 units)", "Distinct from the Hastings Street Residence record", "Wet-area assembly"],
  },
  // 45
  "craft-beer-market-kelowna": {
    industries: ["food-service"],
    facilityType: "Restaurant kitchen",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Back-of-house photo as lead image"],
  },
  // 46
  "33-acres-brewery": {
    industries: ["food-service", "industrial"],
    facilityType: "Brewery",
    products: ["frp"],
    manufacturerDetails: ["Crane Composites FRP", "Specialized adhesive where FRP was bonded over metal"],
    confirm: ["Repair / retrofit over metal", "Installation photo as lead image"],
  },
  // 47
  "richmond-caring-place": {
    overview: "Graham white pebbled FRP in bathrooms at Richmond Caring Place, used as a washable wall finish in a frequently cleaned wet environment.",
    industries: ["commercial", "healthcare"],
    facilityType: "Community facility",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Facility type (community / institutional or healthcare)", "Bathroom FRP"],
  },
  // 48
  "hastings-street-residence": {
    industries: ["commercial"],
    facilityType: "Residential",
    products: ["frp"],
    manufacturerDetails: ["Graham Exceliner"],
    confirm: ["Project identity; distinct from Five West Hastings"],
  },
};

/** DECISIONS.md §6 — initial featured order (existing records only). */
export const featuredProjectSlugs = [
  "dtes",
  "vgh-endoscopy",
  "lions-gate-hospital-angiography-upgrade",
  "peace-arch",
  "port-moody-urgent-and-primary-care-center",
  "chilliwack-urgent-and-primary-care-center",
  "langley-urgent-and-primary-care-center",
  "bc-cancer-agency-x-ray-room",
  "crunch-fitness",
  "bc-hops-co-stainless-steel-paneling-kiln-room",
  "sd70-port-alberni-secondary-school",
  "csn-pharma",
] as const;
