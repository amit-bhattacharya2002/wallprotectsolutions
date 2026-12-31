import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const appDir = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Pin the app directory. A stub package-lock.json in the parent folder
  // otherwise makes Next treat that folder as the workspace root and hang.
  outputFileTracingRoot: appDir,
  turbopack: {
    root: appDir,
  },
  env: {
    NEXT_PUBLIC_SHOW_UNCONFIRMED: process.env.NEXT_PUBLIC_SHOW_UNCONFIRMED ??
      String(process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview"),
  },
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
    /**
     * When set, only matching paths are allowed. Omit `search` so optional
     * query strings (e.g. logo cache-bust `?rev=`) are allowed on any local file.
     */
    localPatterns: [{ pathname: "/**" }],
  },
  // Next.js only shows its dev indicator (the bottom-left "N" badge) in
  // development; production builds suppress it by default. We disable the
  // indicator explicitly so future upgrades can't accidentally turn it back on
  // for the client.
  devIndicators: false,

  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "wallprotectsolutions\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },

  /**
   * 301 redirects from the legacy WordPress URL structure (the old
   * frpinstallations.com Yoast sitemap) to the current routes, so old indexed
   * URLs and inbound backlinks don't 404 and link equity is preserved.
   *
   * Every `source` here is a legacy path that does NOT exist as a real route in
   * this app, so none of these override a working page. Order matters: specific
   * rules precede their catch-alls (first match wins). Trailing slashes are
   * normalized away by Next before matching, so sources omit them.
   */
  async redirects() {
    return [
      { source: "/wall-protection", destination: "/systems/frp-wall-systems", permanent: true },
      // December 2026 route consolidation
      { source: "/schedule-on-site-measurement", destination: "/contact", permanent: true },
      { source: "/frp-benefits", destination: "/why-wall-protection", permanent: true },
      { source: "/wall-protection/manufacturers", destination: "/manufacturers", permanent: true },
      { source: "/wall-protection/manufacturers/crane-composites", destination: "/wall-protection/manufacturers/valto", permanent: true },
      { source: "/wall-protection/manufacturers/graham", destination: "/wall-protection/manufacturers/stabilit-graham", permanent: true },
      { source: "/wall-protection/manufacturers/am-clad", destination: "/systems/hygienic-wall-cladding", permanent: true },
      { source: "/wall-protection/manufacturers/ricochet", destination: "/wall-protection/manufacturers/inpro#ricochet", permanent: true },
      { source: "/frp-benefits/cost-effective", destination: "/why-wall-protection#lifecycle-value", permanent: true },
      { source: "/frp-benefits/corrosion-resistance", destination: "/why-wall-protection#moisture-chemical-resistance", permanent: true },
      { source: "/frp-benefits/impact-resistance", destination: "/why-wall-protection#impact-damage-prevention", permanent: true },
      { source: "/frp-benefits/lightweight", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefits/high-strength", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefits/flexibility", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefits/thermal-properties", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefits/electrical-properties", destination: "/systems/frp-wall-systems", permanent: true },

      // ── Legacy top-level pages ──
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/why-frp", destination: "/why-wall-protection", permanent: true },
      { source: "/get-a-project-quote", destination: "/quote", permanent: true },
      { source: "/recent-frp-installations", destination: "/projects", permanent: true },
      { source: "/frp-service", destination: "/services/frp-service", permanent: true },
      { source: "/frp-installation", destination: "/services/frp-installation", permanent: true },
      { source: "/frp-sales", destination: "/services/frp-sales", permanent: true },

      // ── Legacy manufacturer / product detail pages → new manufacturer pages ──
      { source: "/wall-protection/frp-wall-protection/graham-frp-fiberglass-reinforced-plastic", destination: "/wall-protection/manufacturers/stabilit-graham", permanent: true },
      { source: "/wall-protection/frp-wall-protection/crane-composites-frp-fiberglass-reinforced-plastic", destination: "/wall-protection/manufacturers/valto", permanent: true },
      { source: "/wall-protection/frp-wall-protection/marlite-frp-fiberglass-reinforced-plastic", destination: "/wall-protection/manufacturers/marlite", permanent: true },
      { source: "/wall-protection/frp-wall-protection/nudo-fiberlite-frp-fiberglass-reinforced-plastic", destination: "/wall-protection/manufacturers/nudo", permanent: true },
      { source: "/wall-protection/frp-wall-protection/panolam-frp-fiberglass-reinforced-plastic-surface-systems", destination: "/wall-protection/manufacturers/panolam", permanent: true },
      { source: "/wall-protection/frl-wall-protection/panolam-frl-fiber-reinforced-laminate", destination: "/wall-protection/manufacturers/panolam", permanent: true },

      // Legacy PVC-liner product pages → PVC liner system (no per-product pages)
      { source: "/wall-protection/pvc-liner-panels/delpro-interlocking-pvc-panel", destination: "/systems/pvc-liner", permanent: true },
      { source: "/wall-protection/pvc-liner-panels/muralex-pvc-interlocking-liner-panels", destination: "/systems/pvc-liner", permanent: true },
      { source: "/wall-protection/pvc-liner-panels/octaform-quickliner", destination: "/systems/pvc-liner", permanent: true },
      { source: "/wall-protection/pvc-liner-panels/clean16-pvc-wall-and-ceiling-protection-paneling", destination: "/systems/pvc-liner", permanent: true },

      // Legacy specialty product pages → wall protection system
      { source: "/wall-protection/specialty-wall-protection/acrovyn-wall-covering-and-panels", destination: "/systems/wall-protection", permanent: true },
      { source: "/wall-protection/specialty-wall-protection/korogard-protective-wall-coverings", destination: "/systems/wall-protection", permanent: true },

      // ── Legacy wall-protection categories → new systems pages ──
      { source: "/wall-protection/frp-wall-protection", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/wall-protection/frl-wall-protection", destination: "/systems/frl-decorative", permanent: true },
      { source: "/wall-protection/pvc-liner-panels", destination: "/systems/pvc-liner", permanent: true },
      { source: "/wall-protection/specialty-wall-protection", destination: "/systems/wall-protection", permanent: true },
      { source: "/wall-protection/stainless-steel-paneling", destination: "/systems/stainless-protection", permanent: true },

      // ── Legacy FRP benefits (singular → plural; two renamed slugs first) ──
      { source: "/frp-benefit/weight", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefit/strength", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefit/cost-effective", destination: "/why-wall-protection#lifecycle-value", permanent: true },
      { source: "/frp-benefit/corrosion-resistance", destination: "/why-wall-protection#moisture-chemical-resistance", permanent: true },
      { source: "/frp-benefit/impact-resistance", destination: "/why-wall-protection#impact-damage-prevention", permanent: true },
      { source: "/frp-benefit/lightweight", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefit/high-strength", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefit/flexibility", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefit/thermal-properties", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefit/electrical-properties", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/frp-benefit/:slug", destination: "/why-wall-protection", permanent: true },
      { source: "/frp-benefit", destination: "/why-wall-protection", permanent: true },

      // ── Legacy projects ──
      // 34 of the 37 project slugs in the old Yoast sitemap exist verbatim under
      // /projects/, so a slug-preserving redirect keeps their page-level link
      // equity. The three renamed slugs are mapped explicitly first.
      { source: "/project/bc-cancer-agency", destination: "/projects/bc-cancer-agency-x-ray-room", permanent: true },
      { source: "/projects/bc-cancer-agency", destination: "/projects/bc-cancer-agency-x-ray-room", permanent: true },
      { source: "/project/bc-hops-co", destination: "/projects/bc-hops-co-stainless-steel-paneling-kiln-room", permanent: true },
      { source: "/project/ross-place-retirement", destination: "/projects/ross-place-retirement-residence", permanent: true },
      { source: "/project/port-alberni-secondary-school", destination: "/projects/sd70-port-alberni-secondary-school", permanent: true },
      // Duplicate project merged 15 Dec 2026 (Conair flight-simulator room): old URLs go straight to the merged record.
      { source: "/projects/flight-simulator-room", destination: "/projects/abbotsford-airport", permanent: true },
      { source: "/project/flight-simulator-room", destination: "/projects/abbotsford-airport", permanent: true },
      { source: "/project/:slug", destination: "/projects/:slug", permanent: true },
      // Bare /project and any multi-segment stragglers fall back to the index.
      { source: "/project/:slug*", destination: "/projects", permanent: true },

      // ── Legacy WordPress taxonomies (no 1:1 equivalent) ──
      { source: "/type/frp", destination: "/systems/frp-wall-systems", permanent: true },
      { source: "/type/frl", destination: "/systems/frl-decorative", permanent: true },
      { source: "/type/pvc", destination: "/systems/pvc-liner", permanent: true },
      { source: "/type/stainless-steel", destination: "/systems/stainless-protection", permanent: true },
      { source: "/type/acrovyn", destination: "/systems/wall-protection", permanent: true },
      { source: "/type/specialty", destination: "/systems/wall-protection", permanent: true },
      { source: "/type/:slug*", destination: "/systems", permanent: true },
      { source: "/sector/:slug*", destination: "/industries", permanent: true },
      { source: "/room/:slug*", destination: "/industries", permanent: true },
    ];
  },
};

export default nextConfig;
