import { buildSearchIndex } from "@/app/lib/search/build";

// Built once at build time; the browser loads it only when a search UI opens.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex(), {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
