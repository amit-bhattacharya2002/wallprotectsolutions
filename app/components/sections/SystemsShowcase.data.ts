import { product } from "@/app/data/products";
export interface ShowcaseSystem {
  id: string;
  number: string;
  name: string;
  manufacturer: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  pinPosition: { x: number; y: number };
}

export const SYSTEMS: ShowcaseSystem[] = [
  {
    id: "wall-protection",
    number: "01",
    name: product("wall-protection").name,
    manufacturer: "Construction Specialties · Inpro · Ricochet",
    description:
      "Supply and installation of Acrovyn wall protection sheets, crash rails, corner guards, wall guards, handrails and door and frame protection.",
    href: product("wall-protection").route,
    imageSrc: "/images/showcase/wall-protection.jpg",
    imageAlt: "Healthcare corridor with Acrovyn wall protection wainscot",
    pinPosition: { x: 72, y: 55 },
  },
  {
    id: "hygienic-wall-cladding",
    number: "02",
    name: product("hygienic-cladding").name,
    manufacturer: "Altro Whiterock · Puraguard",
    description:
      "We supply and install hygienic wall cladding for hand hygiene stations, utility rooms and clinical spaces, with joints and transitions detailed to project specifications.",
    href: product("hygienic-cladding").route,
    imageSrc: "/images/showcase/hygienic-cladding.jpg",
    imageAlt: "Food processing facility with seamless hygienic wall cladding",
    pinPosition: { x: 65, y: 25 },
  },
  {
    id: "frp-wall-systems",
    number: "03",
    name: product("frp").name,
    manufacturer: "Valto · Marlite · Panolam",
    description:
      "FRP panels provide cleanable finishes in utility and service areas. Decorative FRL panels combine impact resistance with a range of finishes for healthcare and institutional interiors.",
    href: product("frp").route,
    imageSrc: "/images/showcase/frp-systems.jpg",
    imageAlt: "Healthcare facility with decorative wood-grain FRP wall panels",
    pinPosition: { x: 75, y: 55 },
  },
];

export const SYSTEMS_COUNT = SYSTEMS.length;
