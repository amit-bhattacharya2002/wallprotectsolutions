export const products = [
  {
    "id": "wall-protection",
    "name": "Wall Protection Products",
    "shortName": "Wall Protection Products",
    "route": "/systems/wall-protection",
    "description": "Acrovyn, Inpro and Ricochet: wall sheets, rails, guards, handrails and door/frame protection.",
    "manufacturers": [
      "construction-specialties",
      "inpro"
    ],
    "confirmed": true
  },
  {
    "id": "hygienic-cladding",
    "name": "Hygienic Wall Cladding",
    "shortName": "Hygienic Wall Cladding",
    "route": "/systems/hygienic-wall-cladding",
    "description": "Altro Whiterock, Puraguard, Tegulis and True North hygienic cladding.",
    "manufacturers": [
      "altro",
      "true-north"
    ],
    "confirmed": true
  },
  {
    "id": "frl-decorative",
    "name": "FRL & Decorative Wall Panels",
    "shortName": "FRL & Decorative Panels",
    "route": "/systems/frl-decorative",
    "description": "Panolam FRL and Formica HardStop; Panolam offers 400+ colour and pattern options.",
    "manufacturers": [
      "panolam",
      "formica",
      "marlite"
    ],
    "confirmed": true
  },
  {
    "id": "stainless",
    "name": "Stainless Steel Wall Protection",
    "shortName": "Stainless Steel Protection",
    "route": "/systems/stainless-protection",
    "description": "Custom stainless cladding, corner guards, wall end caps and impact protection.",
    "manufacturers": [],
    "confirmed": true
  },
  {
    "id": "frp",
    "name": "FRP Wall & Ceiling Panels",
    "shortName": "FRP Wall & Ceiling Panels",
    "route": "/systems/frp-wall-systems",
    "description": "Traditional and decorative FRP panels from established manufacturers.",
    "manufacturers": [
      "stabilit-graham",
      "valto",
      "marlite",
      "nudo",
      "panolam"
    ],
    "confirmed": true
  },
  {
    "id": "wet-wall",
    "name": "Solid Surface Wet Wall Systems",
    "shortName": "Wet Wall Systems",
    "route": "/systems/wet-wall",
    "description": "Avonite solid surface wet wall solutions.",
    "manufacturers": [
      "avonite"
    ],
    "confirmed": true
  },
  {
    "id": "architectural-specialties",
    "name": "Architectural Specialties",
    "shortName": "Architectural Specialties",
    "route": "/systems/architectural-specialties",
    "description": "Expansion joints, entrance mats, cubicle tracks and related products.",
    "manufacturers": [
      "construction-specialties",
      "inpro"
    ],
    "confirmed": true
  },
  {
    "id": "washroom",
    "name": "Washroom Accessories & Partitions",
    "shortName": "Washroom Accessories & Partitions",
    "route": "/systems/washroom-accessories-partitions",
    "description": "Washroom accessories and toilet partitions.",
    "manufacturers": [
      "asi",
      "frost"
    ],
    "confirmed": true
  },
  {
    "id": "pvc-liner",
    "name": "PVC Liner Systems",
    "shortName": "PVC Liner Systems",
    "route": "/systems/pvc-liner",
    "description": "Interlocking PVC wall and ceiling liners for industrial and agricultural applications.",
    "manufacturers": [
      "octaform",
      "clean-16",
      "ez-liner",
      "ag-tuf",
      "delpro"
    ],
    "confirmed": true
  }
] as const;
export type Product = (typeof products)[number];
export type ProductId = Product["id"];
export function product(id: ProductId) {
  return products.find(p => p.id === id)!;
}
export const productLinks = products.map(p => ({ name: p.shortName, href: p.route }));
