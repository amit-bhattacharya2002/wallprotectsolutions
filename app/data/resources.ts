export interface ResourceArticle {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  summary: string[];
  takeaways: string[];
  diagram?: "sink-splash-zone" | "room-map" | "wall-finish-guide";
  relatedSlugs?: string[];
  /** Staging for technical rewrites: "in-review" articles stay live but are left out of search. */
  status?: "published" | "in-review";
  /** Healthcare topic: shows the healthcare limitation note (reviews/knowledge-articles.md §1). */
  healthcareTopic?: boolean;
}

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "healthcare-sink-splash-zones",
    status: "published",
    healthcareTopic: true,
    title: "Understanding healthcare sink splash zones",
    description: "Why healthcare hand hygiene sinks often need enhanced, cleanable wall surface protection around moisture, cleaning, and splash exposure.",
    tags: ["Healthcare", "Sink Splash Zones", "IPAC Considerations"],
    diagram: "sink-splash-zone",
    relatedSlugs: [
      "altro-whiterock-vs-frp-healthcare",
      "products-hospital-washrooms-showers",
      "wall-protection-transitions-adjacent-finishes",
    ],
    summary: [
      "Healthcare sink locations often create demanding surface conditions because water, soap, disinfectants, and repeated cleaning all meet at one wall assembly. The right finish is not only about appearance; it is about cleanability, moisture resistance, durability, and how penetrations and transitions are detailed.",
      "Hand hygiene stations, clinical sinks, utility sinks, and patient washroom sinks can each have different performance expectations. In some spaces, FRP or a trim-finished panel system may be appropriate. In others, a welded hygienic wall system or stainless protection may be considered because the cleaning protocol and moisture exposure are more demanding.",
      "Final design requirements vary by health authority, project specifications, room classification, and Infection Prevention & Control review. Our role is to help the construction team understand product options, installation implications, and details that commonly affect long-term performance.",
    ],
    takeaways: [
      "Sink-adjacent wall surfaces should be evaluated for moisture, chemical exposure, cleanability, and penetrations.",
      "Common systems include Altro Whiterock, FRP, Acrovyn sheet, stainless steel, and wet-wall assemblies depending on the room.",
      "Confirm final requirements with the design team, health authority standards, project specifications, and IPAC review.",
    ],
  },
  {
    slug: "clean-utility-vs-soiled-utility-surface-considerations",
    status: "published",
    healthcareTopic: true,
    title: "Clean utility vs soiled utility rooms: surface considerations",
    description: "How clean utility and soiled utility rooms differ, and why wall system selection should reflect cleaning, moisture, storage, and clinical workflow demands.",
    tags: ["Healthcare", "Utility Rooms", "Hygienic Systems"],
    diagram: "room-map",
    relatedSlugs: [
      "healthcare-sink-splash-zones",
      "altro-whiterock-vs-frp-healthcare",
      "welded-hygienic-wall-systems-worth-cost",
    ],
    summary: [
      "Clean utility and soiled utility rooms may sit close together on a drawing, but they usually place different demands on interior finishes. Clean utility rooms often prioritize storage, cleanable surfaces, and protection from cart or equipment impact. Soiled utility rooms more often involve moisture, waste handling, frequent cleaning, and higher exposure to splashes and chemicals.",
      "Because the use case is different, the wall protection strategy should not be selected by room name alone. The team should consider the sink condition, cleaning protocol, cart traffic, penetrations, casework transitions, and whether the space requires a seamless hygienic finish or a durable trim-finished panel system.",
      "Early review of utility rooms helps avoid late substitutions, awkward transitions, and overspending on systems that are not required in every room.",
    ],
    takeaways: [
      "Clean utility rooms often need durable cleanable protection around storage and equipment movement.",
      "Soiled utility rooms often require higher attention to moisture, splash exposure, and cleaning chemicals.",
      "Room-by-room review is stronger than applying one wall finish across every healthcare support space.",
    ],
  },
  {
    slug: "operating-room-surface-considerations",
    status: "published",
    healthcareTopic: true,
    title: "Operating room surface considerations",
    description: "A practical overview of cleanable, seamless, and impact-resistant wall finish considerations around ORs and adjacent clinical spaces.",
    tags: ["Operating Rooms", "Healthcare", "Hygienic Systems"],
    relatedSlugs: [
      "welded-hygienic-wall-systems-worth-cost",
      "altro-whiterock-vs-frp-healthcare",
      "wall-protection-transitions-adjacent-finishes",
    ],
    summary: [
      "Operating rooms and OR-adjacent spaces require careful coordination between infection-control expectations, durability, cleaning protocols, and architectural detailing. The wall finish is only one part of that assembly, but it has a major impact on long-term maintenance and cleanability.",
      "Welded hygienic wall systems are often considered where seamless, crevice-free surfaces are required. Adjacent corridors, procedure areas, storage rooms, and support spaces may require different levels of protection depending on traffic, cleaning, and clinical use.",
      "The important construction question is not simply which product is specified. It is whether the selected system, transitions, penetrations, corners, and terminations are coordinated early enough to perform as intended.",
    ],
    takeaways: [
      "OR-related spaces should be reviewed for cleanability, transitions, penetrations, and clinical workflow.",
      "Seamless hygienic systems are valuable where the room classification and cleaning requirements justify them.",
      "Adjacent healthcare spaces may need a different balance of impact protection, moisture resistance, and finish quality.",
    ],
  },
  {
    slug: "healthcare-wall-finish-selection-guide",
    status: "published",
    healthcareTopic: true,
    title: "Healthcare wall finish selection guide",
    description: "A high-level comparison of painted drywall, FRP, Acrovyn sheet, Altro Whiterock, FRL, and stainless protection in healthcare environments.",
    tags: ["Healthcare", "Specification", "Wall Finishes"],
    diagram: "wall-finish-guide",
    relatedSlugs: [
      "frp-vs-frl",
      "altro-whiterock-vs-frp-healthcare",
      "acrovyn-vs-inpro",
    ],
    summary: [
      "Healthcare wall finish selection is usually a balance between cleanability, impact resistance, moisture resistance, chemical resistance, cost, and finish expectations. No single wall system belongs everywhere.",
      "Painted drywall may be appropriate in low-impact spaces. FRP can be practical in support and utility rooms. Acrovyn sheet and similar Wall Protection Products are often used for impact resistance in corridors and patient-facing areas. Altro Whiterock and other welded hygienic systems are used where seamless cleanable surfaces are required. FRL can provide a more architectural appearance in public or corridor spaces. Stainless protection is commonly used in harsh or custom conditions.",
      "The strongest specification decisions come from matching the system to the room, cleaning protocol, budget, and long-term maintenance expectation.",
    ],
    takeaways: [
      "Select wall systems by room condition and performance need, not just by product familiarity.",
      "Balance cleanability, impact, moisture, chemical exposure, appearance, and budget.",
      "Use trade input early to match the specification to each room and coordinate transitions.",
    ],
  },
  {
    slug: "impact-protection-healthcare-corridors",
    status: "published",
    healthcareTopic: true,
    title: "Impact protection in healthcare corridors",
    description: "How to think about wall guards, corner guards, crash rails, sheet protection, and door protection in healthcare corridors.",
    tags: ["Corridors", "Wall Protection", "Healthcare"],
    relatedSlugs: [
      "crash-rails-corner-guards-corridor-protection",
      "acrovyn-vs-inpro",
      "healthcare-wall-finish-selection-guide",
    ],
    summary: [
      "Healthcare corridors take abuse from beds, carts, wheelchairs, equipment, maintenance traffic, and daily public use. A corridor protection package should respond to the actual impact source and height rather than relying on one default product everywhere.",
      "Corner guards, wall guards, crash rails, handrails, door protection, and sheet protection each solve different problems. In high-traffic healthcare areas, the package often combines several elements with coordinated mounting heights, colours, and transitions.",
      "Well-planned wall protection reduces repainting, patching, shutdowns, and long-term maintenance disruption while still supporting the design intent of the facility.",
    ],
    takeaways: [
      "Match protection type to impact source, traffic pattern, and corridor use.",
      "Combine rails, guards, sheet protection, and door protection where needed.",
      "Coordinate colour, profile, mounting height, and transitions early.",
    ],
  },
  {
    slug: "decorative-vs-hygienic-wall-systems",
    status: "published",
    healthcareTopic: true,
    title: "Understanding Decorative and Hygienic Wall Systems",
    description: "Where FRL and decorative protection systems fit, where welded hygienic systems fit, and why the two should not be treated as interchangeable.",
    tags: ["FRL", "Hygienic Systems", "Healthcare"],
    relatedSlugs: [
      "frp-vs-frl",
      "healthcare-wall-finish-selection-guide",
      "welded-hygienic-wall-systems-worth-cost",
    ],
    summary: [
      "Decorative wall systems and hygienic wall systems can both appear in healthcare projects, but they usually solve different problems. FRL and decorative wall panels are often selected where durability, impact resistance, and a finished architectural appearance matter. Welded hygienic systems are selected where cleanability and seamless surfaces are the primary performance drivers.",
      "Confusing the two can create problems. A decorative panel may look appropriate in a corridor or public-facing clinical space, but appearance alone is not a basis for substitution where the specification calls for a welded hygienic wall system. Conversely, a fully welded hygienic system may be unnecessary in a space where the real need is impact resistance and finish quality.",
      "The more useful question is: what does the room need to withstand, how will it be cleaned, and what appearance standard is expected?",
    ],
    takeaways: [
      "Use decorative systems where appearance and durability are the primary needs.",
      "Use hygienic systems where cleanability, moisture resistance, and seamless detailing are required.",
      "Avoid treating FRL, FRP, and welded hygienic systems as direct substitutes without reviewing room requirements.",
    ],
  },
  {
    slug: "healthcare-renovation-surface-protection-considerations",
    status: "published",
    healthcareTopic: true,
    title: "Healthcare renovation surface protection considerations",
    description: "What GCs and project teams should consider when installing wall protection and hygienic systems in active or phased healthcare renovations.",
    tags: ["Healthcare Renovation", "Pre-Construction", "Phasing"],
    relatedSlugs: [
      "value-engineering-wall-protection-scopes",
      "wall-protection-transitions-adjacent-finishes",
      "healthcare-wall-finish-selection-guide",
    ],
    summary: [
      "Healthcare renovations are rarely simple. Work may happen near active clinical areas, under phased schedules, with infection-control procedures, limited access, and tight shutdown windows. Wall protection and hygienic systems need to be planned around those constraints.",
      "The installation sequence, material staging, dust control, noise, penetrations, and tie-ins to existing finishes can all affect the project. Early review helps the team identify long-lead materials, awkward transitions, and room conditions that could slow installation once construction starts.",
      "A specialty subcontractor with healthcare experience can help flag practical issues before they become field problems, especially where wall protection ties into casework, flooring, ceilings, plumbing fixtures, or existing substrates.",
    ],
    takeaways: [
      "Plan wall protection scopes around access, phasing, active facilities, and shutdown windows.",
      "Review existing substrates, penetrations, transitions, and adjacent trades early.",
      "Use pre-construction input to reduce field surprises in clinical renovation work.",
    ],
  },
  {
    slug: "frp-vs-frl",
    status: "published",
    title: "FRP vs FRL: When to use each",
    description: "The difference between Fibreglass Reinforced Plastic and Fiber Reinforced Laminate panels, when each is appropriate, and how to specify them correctly for healthcare and institutional projects.",
    tags: ["FRP", "FRL", "Specification"],
    summary: [
      "FRP and FRL are both durable interior panel systems, but they solve different problems. FRP is typically selected for utility, support, and washdown spaces where hygiene, impact resistance, and moisture resistance matter more than finish quality.",
      "FRL is used when the project needs a more architectural appearance without giving up the durability of a fibre-reinforced panel. In healthcare corridors, reception areas, and public-facing institutional interiors, FRL offers a different balance of durability and finish.",
      "The practical decision usually comes down to finish expectations, room classification, budget, and the need to coordinate with adjacent architectural materials.",
    ],
    takeaways: [
      "Use FRP for back-of-house, support, and moisture-prone spaces where function matters most.",
      "Use FRL where the wall panel must perform like protection but read more like finished architecture.",
      "Review transitions, trim conditions, and room-by-room aesthetic expectations before finalizing the specification.",
    ],
  },
  {
    slug: "altro-whiterock-vs-frp-healthcare",
    status: "published",
    healthcareTopic: true,
    title: "Selecting Hygienic Wall Finishes for Healthcare",
    description: "An introduction to welded hygienic cladding, trim-finished hygienic options and FRP, and what to confirm before selecting a finish.",
    tags: ["Altro Whiterock", "FRP", "Healthcare", "Hygienic Systems"],
    summary: [
      "Altro Whiterock and FRP are both used in healthcare, but they do not belong in the same room types by default. Altro Whiterock is a hygienic cladding with welded seams and thermoformed corners where specified.",
      "FRP is used in healthcare support spaces, janitor rooms and service areas where the design permits a durable, cleanable trim-finished panel.",
      "The selection depends on the substrate, details, finish, moisture exposure, maintenance and the approvals required for each room, not on habit or whichever material appears more often in the project manual.",
    ],
    takeaways: [
      "Consider welded hygienic systems where the specification calls for welded seams and formed corners.",
      "Use FRP where the design permits a trim-finished panel system.",
      "Confirm room-specific requirements early with the design team and infection-control stakeholders.",
    ],
  },
  {
    slug: "acrovyn-vs-inpro",
    status: "published",
    title: "Architectural Wall Protection Product Options",
    description: "Construction Specialties Acrovyn and Inpro both offer wall protection product lines. This article covers the practical differences between specific product families.",
    tags: ["Acrovyn", "Inpro", "Wall Protection"],
    summary: [
      "Acrovyn and Inpro both provide complete wall protection families for corridors, patient areas, schools, and institutional interiors.",
      "Selection tends to come down to specification precedent, availability, budget, specific product geometry, and the surrounding package of related products such as handrails, door protection, curtain track, or expansion joint covers.",
      "Selection usually starts from the specific application rather than assuming one manufacturer is always the right answer.",
    ],
    takeaways: [
      "Compare the exact product family, not just the manufacturer name.",
      "Consider coordination with related Division 10 items when choosing a system.",
      "Use manufacturer-neutral evaluation to balance specification intent, lead times, and budget.",
    ],
  },
  {
    slug: "welded-hygienic-wall-systems-worth-cost",
    status: "published",
    healthcareTopic: true,
    title: "Benefits of Welded Hygienic Wall Systems",
    description: "Welded hygienic wall systems such as Altro Whiterock: welded joints, formed corners, installation requirements and the scope factors that affect cost.",
    tags: ["Altro Whiterock", "Hygienic Systems", "Value Engineering"],
    summary: [
      "Welded hygienic wall systems use welded joints and formed corners, which give fewer trim interruptions and a consistent visual finish. They require substrate preparation and specialized installation.",
      "Scope, material utilization, corners, penetrations and labour can all affect cost. Lifecycle and maintenance are considerations to review with the design team for each project.",
      "The goal is to match the specification to the room use, cleaning protocol and long-term performance expectation of the space.",
    ],
    takeaways: [
      "Consider welded hygienic systems where the specification calls for welded joints and formed corners.",
      "Review scope room by room with the design team before making value engineering decisions.",
    ],
  },
  {
    slug: "products-hospital-washrooms-showers",
    status: "published",
    healthcareTopic: true,
    title: "Wall Finish Options for Hospital Washrooms and Showers",
    description: "A practical guide to product options for healthcare washrooms, shower rooms, and wet areas including Avonite Wet Walls, Altro Whiterock, and FRP.",
    tags: ["Wet Walls", "Avonite", "Healthcare Washrooms"],
    summary: [
      "Hospital washrooms and showers place unusual demands on wall systems because hygiene, moisture detailing, durability, and transitions all matter at the same time. The right product depends on whether the room is a patient washroom, a staff support room, or a clinically sensitive wet space.",
      "Avonite solid surface wet wall systems are one option for healthcare washrooms and showers. Altro Whiterock is often used where the specification requires a welded thermoplastic hygienic system. FRP may be appropriate in support spaces where the design permits.",
      "In wet areas, corners, trims, penetrations, the floor-wall transition and adjacent materials all need careful detailing, so detailing matters as much as material selection. A wall panel alone is not the waterproofing specification.",
    ],
    takeaways: [
      "Choose the system based on room classification, moisture detailing needs, and hygiene expectations.",
      "Coordinate corners, penetrations, and terminations early.",
      "Do not assume one wet-area product is appropriate for every healthcare washroom type.",
    ],
  },
  {
    slug: "when-stainless-wall-protection-right-choice",
    status: "published",
    title: "Applications of Stainless Steel Wall Protection",
    description: "Applications for stainless steel wall protection, including kitchen and equipment areas, custom guards and cladding.",
    tags: ["Stainless Protection", "Food Processing", "Commercial Kitchens"],
    summary: [
      "Stainless steel wall protection is used in applications such as kitchen and equipment areas, custom guards and cladding, and where a durable metal finish is specified.",
      "Stainless also makes sense in locations where the detail needs to be custom-fabricated rather than selected from a standard manufacturer catalogue. End caps, corners, and specialty protection pieces can often be fabricated locally for the exact condition.",
      "Grade, gauge, finish, fastening, backing and chemical compatibility should be reviewed for each application. Stainless steel is corrosion resistant, not corrosion proof.",
    ],
    takeaways: [
      "Consider stainless where the application calls for a durable metal finish or custom-fabricated protection.",
      "Use custom fabrication where standard protection profiles do not solve the condition cleanly.",
      "Review grade, gauge, finish and chemical compatibility before selecting stainless.",
    ],
  },
  {
    slug: "pvc-liner-systems-vs-frp",
    status: "published",
    title: "Applications and Benefits of PVC Liner Systems",
    description: "Interlocking PVC liner systems such as Octaform and Clean 16 for industrial and agricultural applications, and what to check for each manufacturer's system.",
    tags: ["PVC Liner", "FRP", "Industrial", "Agricultural"],
    summary: [
      "PVC liner systems solve a different problem than FRP. They are interlocking wall and ceiling liners used in agricultural, industrial and similar spaces. Mechanically fastened, non-load-bearing cladding is not a structural wall.",
      "FRP is an adhered finish over a stable substrate. PVC liner systems are fastened to supports, so approved supports, spans, fasteners, backing, trims and openings follow each manufacturer's requirements.",
      "The right choice depends on how the wall is built, how the space is cleaned, and how much abuse the surface is expected to take over time.",
    ],
    takeaways: [
      "Confirm supports, spans, fasteners and trims against the specific manufacturer's requirements.",
      "Use FRP where a durable adhered finish is appropriate and the substrate is already in place.",
      "Match the system to the construction assembly as well as the environment.",
    ],
  },
  {
    slug: "wall-protection-transitions-adjacent-finishes",
    status: "published",
    title: "How wall protection materials should terminate into adjacent finishes",
    description: "A guide to transitions between Wall Protection Products and adjacent floor, ceiling, and wall finishes.",
    tags: ["Transitions", "Details", "Specification"],
    summary: [
      "A lot of wall protection problems are not product problems at all. They are transition problems. Even a good product can look poor or perform poorly if the terminations into drywall, base, flooring, ceilings, or other finishes are not resolved early.",
      "Transition details are typically coordinated before submittals are finalized. That allows the team to account for trim thickness, reveal conditions, corner build-ups, movement joints, and how the wall protection package meets surrounding finishes cleanly.",
      "This is one of the areas where early involvement by the subcontractor adds real value, especially in healthcare renovations where there is little tolerance for awkward joints or patchwork detailing.",
    ],
    takeaways: [
      "Resolve transitions early rather than field-adjusting them during installation.",
      "Coordinate with adjacent finish trades and movement-joint conditions.",
      "Use submittals and mockups to confirm visual and performance expectations before procurement.",
    ],
  },
  {
    slug: "value-engineering-wall-protection-scopes",
    status: "published",
    title: "What architects should know about value engineering wall protection scopes",
    description: "Wall protection scopes are often targeted for value engineering. This article helps teams understand which changes preserve intent and which create long-term performance risk.",
    tags: ["Value Engineering", "Specification", "Architects"],
    summary: [
      "Wall protection scopes often get value-engineered late in the process, but not every VE move is equal. Some substitutions preserve the performance intent of the design, while others remove the very characteristics the space depends on.",
      "The strongest VE decisions come from understanding the environment first: impact level, hygiene requirements, cleaning protocol, maintenance expectations, and the visual standard of the project. Once those factors are clear, there is often room to adjust manufacturer, product family, or finish level without compromising the room.",
      "The goal is to protect the long-term function of the space while still helping the project stay on budget.",
    ],
    takeaways: [
      "Value engineer by application, not by blanket material swaps.",
      "Differentiate between true equivalencies and substitutions that erode performance.",
      "Bring wall protection trade input in early enough to avoid late-stage cost shocks.",
    ],
  },
  {
    slug: "crash-rails-corner-guards-corridor-protection",
    status: "published",
    title: "How to choose the right crash rail, corner guard, or corridor protection system",
    description: "A guide to selecting crash rails, chair rails, corner guards, wall guards, and combination rails based on traffic and impact exposure.",
    tags: ["Crash Rails", "Corner Guards", "Wall Guards", "Corridors"],
    summary: [
      "Corridor protection should be selected by traffic pattern and impact type, not by habit. A corridor used by beds, carts, wheelchairs, and equipment needs a different protection strategy than a low-traffic public corridor or administrative wing.",
      "Crash rails, corner guards, wall guards, handrails, and combination rails all solve different problems. In healthcare and institutional projects, the package usually combines multiple elements rather than relying on a single product everywhere.",
      "When the package is planned carefully, corridor protection supports both durability and design intent instead of reading like an afterthought.",
    ],
    takeaways: [
      "Match product type to the actual source and height of impact exposure.",
      "Use combined protection strategies in high-traffic healthcare corridors.",
      "Coordinate colour, profile, and mounting heights with the design team early.",
    ],
  },
];

export function getResourceArticle(slug: string): ResourceArticle | undefined {
  return resourceArticles.find((article) => article.slug === slug);
}
