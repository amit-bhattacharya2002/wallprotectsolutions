// FAQ content — reviews/faq.md (Dec 9, 2026). Answers under a "##" heading in the review are
// verbatim. Retained questions with guidance only were redrafted to that guidance and are listed
// in docs/website-review/IMPLEMENTATION_REPORT.md for owner review.
// FRL = Fiber Reinforced Laminate (DECISIONS.md overrides the FAQ review's "Fibreglass").
// Staff editing without a developer requires a CMS; recorded as a gap in the report.
import { isVisible } from "../lib/visibility";

export interface FAQLink {
  label: string;
  href: string;
}

export interface FAQItem {
  /** Stable, shareable id: /faq#<id> opens this question. */
  id: string;
  question: string;
  answer: string;
  links?: FAQLink[];
  /** External sources cited by the answer. */
  sources?: FAQLink[];
  confirmed?: boolean;
}

export interface FAQCategory {
  slug: string;
  title: string;
  items: FAQItem[];
}

const categories: FAQCategory[] = [
  {
    slug: "general",
    title: "General Company Questions",
    items: [
      {
        id: "facility-types",
        question: "What types of facilities do you typically work in?",
        answer:
          "We supply and install architectural wall protection, hygienic cladding and specialty products across a wide range of environments, including hospitals, clinics, long-term care facilities, schools, universities, childcare, commercial and retail buildings, government and institutional facilities, recreation centres, restaurants, commercial kitchens, food processing, pharmaceutical and manufacturing facilities, industrial and agricultural buildings, and multi-residential developments. Healthcare is an area of specialized expertise, not a limitation on the projects we undertake.",
        links: [{ label: "Industries", href: "/industries" }],
      },
      {
        id: "supply-and-install",
        question: "Do you supply and install?",
        answer:
          "Yes. We supply and install wall protection, hygienic cladding and architectural specialty products, coordinating procurement, delivery and installation for the contracted scope. If you need replacement materials or repair support for an existing installation, see Maintenance, Repairs & Replacement Materials.",
        links: [
          { label: "Services Overview", href: "/services" },
          { label: "Maintenance, Repairs & Replacement Materials", href: "/faq#maintenance" },
        ],
      },
      {
        id: "service-areas",
        question: "What areas of British Columbia do you serve?",
        answer:
          "We work on projects across British Columbia, including Metro Vancouver, the Fraser Valley, Vancouver Island and the Interior. Contact us to discuss projects in other locations.",
        links: [{ label: "Service Areas", href: "/city" }],
      },
      {
        id: "active-facilities",
        question: "Do you work in active healthcare facilities?",
        answer:
          "Yes. Much of our healthcare work takes place in hospitals and clinics that remain in operation. We coordinate with the project team on site access, scheduling, safety and infection prevention and control requirements for each project.",
        links: [{ label: "Healthcare", href: "/healthcare" }],
      },
      {
        id: "worksafebc-vrca",
        question: "Are you registered with WorkSafeBC and a member of the VRCA?",
        answer:
          "Yes. We are registered with WorkSafeBC and are members of the Vancouver Regional Construction Association (VRCA).",
        links: [{ label: "About Us", href: "/about" }],
      },
    ],
  },
  {
    slug: "pre-construction",
    title: "Pre-Construction & Estimating",
    items: [
      {
        id: "product-selection-budget-pricing",
        question: "Can you help with product selection and budget pricing during pre-construction?",
        answer:
          "Yes. When engaged by the project team, we can help review product options, applications and budget pricing, and identify products with longer lead times, so the specified products suit the project schedule.",
        links: [{ label: "Preconstruction Support", href: "/pre-construction" }],
      },
      {
        id: "alternates-value-engineering",
        question: "Can you suggest alternates or value-engineered options?",
        answer:
          "When engaged on a project, we can assist the project team in identifying alternate products from multiple manufacturers that may meet the specification intent, budget or schedule. Any alternate is subject to review and approval by the project team.",
        links: [
          { label: "Value Engineering", href: "/pre-construction#value-engineering" },
          { label: "Manufacturer Partners", href: "/manufacturers" },
        ],
      },
      {
        id: "when-to-involve-us",
        question: "When should we involve you in a project?",
        answer:
          "Early involvement, during design or pre-construction, gives the most opportunity to review product options, transitions to adjacent materials, budget and lead times. We can also help at tender and during construction.",
        links: [{ label: "Preconstruction Support", href: "/pre-construction" }],
      },
      {
        id: "selecting-a-system",
        question: "How do you determine the right wall protection system for a given application?",
        answer:
          "We consider how the space is used, impact exposure, cleaning practices, moisture, design requirements, budget and project specifications. We can help identify suitable products and details when engaged by the project team. Final selections are coordinated with the project’s design and clinical teams where applicable.",
        links: [
          { label: "Products Overview", href: "/systems" },
          { label: "Knowledge Centre", href: "/resources" },
        ],
      },
      {
        id: "long-lead-materials",
        question: "How do you manage long-lead materials and procurement?",
        answer:
          "We identify potential procurement challenges early in the project. Each product has its own manufacturing lead times, availability and delivery requirements. We coordinate product approvals, purchasing and delivery with the project team to align material availability with the construction schedule and minimize potential delays.",
        links: [{ label: "Material Procurement", href: "/pre-construction#material-procurement" }],
      },
    ],
  },
  {
    slug: "submittals",
    title: "Submittals & Documentation",
    items: [
      {
        id: "submittals-shop-drawings-samples",
        question: "Do you prepare submittals, shop drawings and samples?",
        answer:
          "Yes. On projects where we are engaged, we prepare submittals, including product data, samples and shop drawings where required. The scope of documentation is project-specific and follows the project specifications.",
        links: [{ label: "Submittals", href: "/pre-construction#submittals" }],
      },
      {
        id: "closeout-warranty",
        question: "Do you provide closeout and warranty documentation?",
        answer:
          "Yes. On projects where we are engaged, we provide closeout documentation, such as product data, maintenance information and warranty documentation, as required by the project specifications.",
        links: [{ label: "Closeout", href: "/pre-construction#closeout" }],
      },
    ],
  },
  {
    slug: "healthcare-hygienic",
    title: "Healthcare & Hygienic Cladding",
    items: [
      {
        id: "frp-vs-welded-hygienic",
        question: "What is the difference between FRP and a welded hygienic wall system?",
        answer:
          "FRP (Fibreglass Reinforced Plastic) panels are typically installed using adhesive, with finishing trims or sealant at joints and edges. Mechanical rivets are available but generally used infrequently. FRP provides durable, moisture-resistant, easy-to-clean surfaces across a wide range of applications. Weldable hygienic cladding uses thermoplastic sheets that can be heat-welded at joints and thermoformed at corners to create a continuous, easy-to-clean finish. Selection depends on the use, conditions and specifications.",
        links: [
          { label: "FRP Wall & Ceiling Panels", href: "/systems/frp-wall-systems" },
          { label: "Hygienic Wall Cladding", href: "/systems/hygienic-wall-cladding" },
        ],
      },
      {
        id: "altro-whiterock",
        question: "Where should Altro Whiterock be used?",
        answer:
          "Altro Whiterock is suitable for environments requiring durable, hygienic and easy-to-clean wall surfaces. Applications include operating and procedure rooms, diagnostic imaging suites, clean and soiled utility rooms, medical laboratories, sterile processing departments, patient washrooms and showers, commercial kitchens and pharmaceutical manufacturing. Weldable seams and thermoformable corners suit demanding cleaning and hygiene requirements.",
        links: [{ label: "Altro", href: "/wall-protection/manufacturers/altro" }],
        sources: [{ label: "Altro Whiterock (manufacturer)", href: "https://www.altro.com/us/products/altro-whiterock" }],
      },
      {
        id: "puraguard-true-north",
        question: "When should Altro Puraguard or True North be used?",
        answer:
          "Altro Puraguard is a hygienic PVC wall panel installed using finishing trims; it is not weldable. It is suitable for applications such as commercial kitchens, utility areas and healthcare spaces requiring washable, moisture-resistant surfaces. True North is a weldable hygienic wall cladding system, similar in application to Altro Whiterock, with heat-welded seams and thermoformable corners.",
        links: [
          { label: "Altro", href: "/wall-protection/manufacturers/altro" },
          { label: "True North", href: "/wall-protection/manufacturers/true-north" },
        ],
      },
      {
        id: "clinical-spaces",
        question: "What wall systems are suitable for procedure rooms and other clinical spaces?",
        answer:
          "Options depend on room use, cleaning protocols, project specifications and clinical requirements. Weldable hygienic cladding, such as Altro Whiterock and True North, may be appropriate where a continuous, cleanable wall finish is required. Other wall protection products may also be suitable for particular areas.",
        links: [{ label: "Healthcare", href: "/healthcare" }],
      },
    ],
  },
  {
    slug: "wall-protection",
    title: "Wall Protection Products",
    items: [
      {
        id: "acrovyn-vs-inpro",
        question: "What is the difference between Acrovyn and Inpro wall protection?",
        answer:
          "Construction Specialties Acrovyn PETG-based wall protection and Inpro PVC-based wall protection are both established product lines. Both offer durable sheets, corner guards, crash rails, handrails and door protection, with a wide selection of colours, textures and finishes. We supply and install both and can assist with selection based on specifications, design requirements, budget and availability.",
        links: [
          { label: "Construction Specialties", href: "/wall-protection/manufacturers/construction-specialties" },
          { label: "Inpro", href: "/wall-protection/manufacturers/inpro" },
          { label: "Wall Protection Products", href: "/systems/wall-protection" },
        ],
      },
      {
        id: "ricochet",
        question: "When should Ricochet flexible wall protection be considered?",
        answer:
          "Ricochet combines wall protection with decorative finishes where durability and interior aesthetics are important. Applications include long-term care resident rooms, patient rooms, healthcare common areas, hospitality, reception areas and commercial interiors. Visually engaging finishes can help create welcoming, less institutional environments.",
        links: [{ label: "Ricochet (Inpro)", href: "/wall-protection/manufacturers/inpro#ricochet" }],
      },
      {
        id: "stainless-steel",
        question: "Where is stainless steel wall protection used?",
        answer:
          "Stainless steel wall protection is used in commercial kitchens, food processing, laboratories, healthcare support areas and other spaces where durable, cleanable metal finishes are appropriate. It can be used for wall cladding, corner protection and other protective details. We coordinate fabrication with local fabricators to suit project needs.",
        links: [{ label: "Stainless Steel Wall Protection", href: "/systems/stainless-protection" }],
      },
    ],
  },
  {
    slug: "frp-frl",
    title: "FRP, FRL & Decorative Panels",
    items: [
      {
        id: "frp-vs-frl",
        question: "What is the difference between FRP and FRL?",
        answer:
          "FRP (Fibreglass Reinforced Plastic) is an economical, durable, moisture-resistant panel used in commercial kitchens, utility rooms, food processing and industrial environments. It is available in smooth and textured finishes. FRL (Fiber Reinforced Laminate) combines wall protection with a much wider selection of decorative colours, woodgrains and patterns, and is commonly used in healthcare corridors, patient rooms, schools, reception areas and commercial interiors. FRL generally represents a significantly higher material investment than traditional FRP. Selection depends on application, appearance, performance and budget.",
        links: [
          { label: "FRP Wall & Ceiling Panels", href: "/systems/frp-wall-systems" },
          { label: "FRL & Decorative Wall Panels", href: "/systems/frl-decorative" },
        ],
      },
      {
        id: "panolam-frl-formica-hardstop",
        question: "Where should Panolam FRL or Formica HardStop be used?",
        answer:
          "These decorative wall protection panels suit healthcare facilities, schools, commercial interiors, hospitality, offices and other environments where durability and interior design matter. Their extensive selection of colours, woodgrains, patterns and decorative finishes provides design flexibility. Applications include corridors, patient rooms, reception areas, feature walls, classrooms and high-traffic public spaces.",
        links: [
          { label: "Panolam", href: "/wall-protection/manufacturers/panolam" },
          { label: "Formica", href: "/wall-protection/manufacturers/formica" },
        ],
      },
      {
        id: "decorative-graphic-systems",
        question: "When should decorative or graphic wall systems be considered?",
        answer:
          "Decorative and graphic wall protection products, such as Acrovyn by Design and Inpro Aspex, combine durability with opportunities for welcoming, visually engaging and functional spaces. Applications include feature walls, custom murals, colour-coded hospital wings, department identification, wayfinding, waiting rooms, reception areas, long-term care resident rooms, paediatric healthcare, educational environments and corporate branding. Research suggests that thoughtfully selected artwork in healthcare settings can support well-being, reduce stress and provide positive distraction. Distinctive colours, imagery and visual landmarks can also support orientation and wayfinding, particularly for people living with dementia.",
        links: [
          { label: "Construction Specialties", href: "/wall-protection/manufacturers/construction-specialties" },
          { label: "Inpro", href: "/wall-protection/manufacturers/inpro" },
        ],
        sources: [
          {
            label: "Foster et al. (2025), The effects of viewing visual artwork on patients, staff, and visitors in healthcare settings: A scoping review. PLOS ONE",
            href: "https://pubmed.ncbi.nlm.nih.gov/40833932/",
          },
          {
            label: "Best Practices in Dementia Care: A Review of the Grey Literature on Guidelines for Staffing and Physical Environment in Long-Term Care. Canadian Journal on Aging",
            href: "https://www.cambridge.org/core/journals/canadian-journal-on-aging-la-revue-canadienne-du-vieillissement/article/best-practices-in-dementia-care-a-review-of-the-grey-literature-on-guidelines-for-staffing-and-physical-environment-in-longterm-care/E7850642227A4A53530DE2E8DCF4C3B8",
          },
          {
            label: "Wayfinding for people with dementia: a review of the role of architectural design",
            href: "https://pubmed.ncbi.nlm.nih.gov/21465436/",
          },
        ],
      },
    ],
  },
  {
    slug: "pvc-liner",
    title: "PVC Liner Systems",
    items: [
      {
        id: "pvc-liner-systems",
        question: "What are PVC liner systems and where are they typically used?",
        answer:
          "PVC liner systems are interlocking wall and ceiling panels used in agricultural buildings, commercial kitchens, food processing, washdown areas, industrial facilities and warehouses. Depending on the selected system and approved installation details, panels may be attached to a suitable substrate or directly to framing. They provide durable, washable, moisture-resistant finishes.",
        links: [{ label: "PVC Liner Systems", href: "/systems/pvc-liner" }],
      },
    ],
  },
  {
    slug: "wet-wall",
    title: "Wet Wall Systems",
    items: [
      {
        id: "washrooms-and-showers",
        question: "What wall systems can be used in patient washrooms and shower rooms?",
        answer:
          "Several wall systems suit washrooms, showers and wet environments: weldable hygienic cladding such as Altro Whiterock and other suitable systems; Altro Tegulis, offering a decorative tile appearance; and solid surface wet wall products such as Avonite. Selection depends on moisture exposure, hygiene requirements, design preferences, installation details and project budget.",
        links: [
          { label: "Hygienic Wall Cladding", href: "/systems/hygienic-wall-cladding" },
          { label: "Solid Surface Wet Wall Systems", href: "/systems/wet-wall" },
        ],
      },
      {
        id: "avonite-wet-walls",
        question: "When should Avonite Wet Walls be used?",
        answer:
          "Avonite Wet Walls are a solid surface option for washrooms, showers and other wet areas where a durable, cleanable finish is desired. They can be considered for healthcare, hospitality, residential care and other suitable applications.",
        links: [{ label: "Avonite", href: "/wall-protection/manufacturers/avonite" }],
      },
    ],
  },
  {
    slug: "architectural-specialties",
    title: "Architectural Specialties & Division 10",
    items: [
      {
        id: "expansion-joint-covers",
        question: "What are architectural expansion joint covers used for?",
        answer:
          "Expansion joint covers accommodate building movement while maintaining functional transitions across floors, walls and ceilings. Selection depends on anticipated movement, joint width, location, traffic loading and applicable project requirements.",
        links: [{ label: "Architectural Specialties", href: "/systems/architectural-specialties" }],
      },
      {
        id: "entrance-mats",
        question: "Why are architectural entrance mat systems used?",
        answer:
          "Entrance mats capture dirt, debris and moisture, reduce wear on interior floors and help maintain safer walking surfaces. Recessed and surface-mounted configurations suit different entrance designs and traffic volumes.",
        links: [{ label: "Architectural Specialties", href: "/systems/architectural-specialties" }],
      },
      {
        id: "cubicle-curtain-tracks",
        question: "Do you supply and install cubicle curtain tracks?",
        answer:
          "Cubicle curtain tracks can be coordinated with wall protection and other specialty products on healthcare projects. Contact us to discuss your project requirements.",
        links: [{ label: "Architectural Specialties", href: "/systems/architectural-specialties" }],
        confirmed: false,
      },
      {
        id: "washroom-accessories-partitions",
        question: "Do you supply washroom accessories and toilet partitions?",
        answer:
          "Washroom accessories and toilet partitions can be coordinated as part of a broader Division 10 scope. Contact us to discuss product availability for your project.",
        links: [{ label: "Washroom Accessories & Partitions", href: "/systems/washroom-accessories-partitions" }],
        confirmed: false,
      },
    ],
  },
  {
    slug: "maintenance",
    title: "Maintenance, Repairs & Replacement Materials",
    items: [
      {
        id: "identify-existing-product",
        question: "Can you help identify an existing wall protection product?",
        answer:
          "Yes. Send photographs, dimensions and any known manufacturer information or product markings. We can help investigate the existing material and suitable replacement options.",
      },
      {
        id: "replacement-materials",
        question: "Can you supply replacement materials?",
        answer:
          "Contact us with your requirements for replacement panels, guards, rails, trims and accessories. We can investigate availability and advise on suitable options.",
      },
      {
        id: "match-colours-finishes",
        question: "Can you match existing colours and finishes?",
        answer:
          "We can investigate original products, colour codes and available compatible alternatives. An exact match may not always be available.",
      },
      {
        id: "other-contractor-installed",
        question: "Can you help if another contractor installed the original material?",
        answer:
          "Yes. Send information about the existing installation and the issue. We can review the material and discuss sourcing or repair options.",
      },
      {
        id: "repair-damaged-wall-protection",
        question: "Can you help repair damaged wall protection?",
        answer:
          "Send photographs and a description of the damaged area, along with dimensions and location. We can assess the request and advise on possible next steps.",
      },
      {
        id: "discontinued-product",
        question: "What if the original product is discontinued?",
        answer: "We can investigate current product availability, compatible replacements and potential alternatives.",
      },
      {
        id: "replacement-request-information",
        question: "What information should I provide for replacement materials or repair support?",
        answer:
          "Include the facility or project location, photos of the existing wall finish and damaged area, measurements, manufacturer or product details if known, and the quantities or extent of work required.",
      },
    ],
  },
];

export const faqCategories: FAQCategory[] = categories
  .map((category) => ({ ...category, items: category.items.filter(isVisible) }))
  .filter((category) => category.items.length > 0);

/** Old category hashes → current category slugs (keeps earlier deep links working). */
export const legacyFaqHashes: Record<string, string> = {
  preconstruction: "pre-construction",
  "wall-protection-systems": "wall-protection",
  "pvc-wet-division10": "pvc-liner",
};

export const replacementSupportHref = "/contact?inquiry=replacement-materials";

export function getFAQByCategory(slug: string): FAQCategory | undefined {
  return faqCategories.find((c) => c.slug === slug);
}

export function getAllFAQItems(): FAQItem[] {
  return faqCategories.flatMap((c) => c.items);
}
