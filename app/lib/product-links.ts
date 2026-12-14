import { product } from "@/app/data/products";
const PRODUCT_LINKS: Record<string, string> = {
  "FRP Panels": product("frp").route,
  "FRP / FRL Panels": product("frp").route,
  "Division Bars": product("frp").route,
  "Inside Corners": product("frp").route,
  "Graham Exceliner": product("frp").route,
  "Crane Composites": product("frp").route,
  "Crane Composites Glasbord": product("frp").route,

  "Wall Protection Products": product("wall-protection").route,
  "FIBO Wall Protection": product("wall-protection").route,
  "Impact-Resistant Panels": product("wall-protection").route,
  "Corner Guards": product("wall-protection").route,
  "Crash Rails": product("wall-protection").route,
  "Acrovyn Wall Protection": product("wall-protection").route,

  "Hygienic Wall Cladding": product("hygienic-cladding").route,
  "Hygienic Cladding": product("hygienic-cladding").route,
  "Hygienic Wall Systems": product("hygienic-cladding").route,
  "Altro Whiterock": product("hygienic-cladding").route,
  "Sealed Corners": product("hygienic-cladding").route,
  "Sealed Joints": product("hygienic-cladding").route,

  "FRL Decorative Panels": product("frl-decorative").route,

  "Architectural Specialties": product("architectural-specialties").route,

  "Octaform Quickliner": product("pvc-liner").route,
  "PVC Liner Systems": product("pvc-liner").route,

  "Stainless Steel Panels": product("stainless").route,
  "Stainless Steel Corner Guards": product("stainless").route,
  "Stainless Door Protection": product("stainless").route,
};

const PRODUCT_PATTERNS: { test: RegExp; href: string }[] = [
  { test: /acrovyn|korogard|crash rail|corner guard|fibo/i, href: product("wall-protection").route },
  { test: /frl|panolam|pionite|nevamar|laminate/i, href: product("frl-decorative").route },
  { test: /octaform|quickliner|pvc|muralex|delpro|clean16/i, href: product("pvc-liner").route },
  { test: /stainless/i, href: product("stainless").route },
  { test: /altro|whiterock|hygienic/i, href: product("hygienic-cladding").route },
  { test: /avonite|wet wall/i, href: product("wet-wall").route },
  { test: /frp|graham|exceliner|crane|glasbord|glasboard|nudo|marlite/i, href: product("frp").route },
];

export function getProductHref(product: string): string {
  if (PRODUCT_LINKS[product]) return PRODUCT_LINKS[product];
  const match = PRODUCT_PATTERNS.find((entry) => entry.test.test(product));
  return match?.href ?? "/systems";
}
