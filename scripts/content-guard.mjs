import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// The redirect table, review documents and this checker contain literal examples
// by design. Scan application sources and the shipped production artefacts.
const errors = /wall protection systems|am-clad|450k|\$450|200k|\$200,?000|\$550(?:k|,?000)|fire-rated laminate|reinforced liner|\b700\+|\b16\+|\b75%|5m sq|12-month|12 month warranty|free site visit|no obligation|1-day response|one business day|zero headaches|walk-in cooler|walk-in freezer|medical-grade|healthcare-grade|food-grade|1685 pinetree|v3e 3a1/gi;
const warnings = /antimicrobial|waterproof|seamless|structural|guarantee|\bPST\b|supply-and-install contractor|healthcare knowledge centre/gi;
let count = 0;
const warned = new Map();
function scan(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) { scan(path); continue; }
    if (!/\.(?:tsx?|jsx?|mjs|json|mdx?|html|rsc|txt|xml|body|css)$/.test(path)) continue;
    const text = readFileSync(path, "utf8");
    for (const match of text.matchAll(errors)) {
      const context = text.slice(Math.max(0, match.index - 35), match.index + match[0].length + 35);
      // Percentages in CSS gradients/animation positions and numerical JS
      // expressions in compiled libraries are not customer-facing stats.
      if (match[0] === "75%" && (/\.css$/.test(path) || /gradient|rgba|translate|opacity|keyframes|[0-9]%[, ]|75%[;})]/.test(context))) continue;
      if (match[0].endsWith("+") && /\.js$/.test(path) && /[\w(]/.test(text[match.index+match[0].length] ?? "")) continue;
      console.error(path, match[0], "at offset", match.index);
      count++;
    }
    for (const match of text.matchAll(warnings)) {
      const term = match[0].toLowerCase();
      if (!warned.has(term)) warned.set(term, new Set());
      warned.get(term).add(path);
    }
  }
}
for (const dir of ["app", "hooks", "public", ".next/server", ".next/static"]) scan(dir);
for (const [term, files] of warned) console.warn("Review", term, [...files].filter(p => !p.startsWith(".next")).join(", "), "in", files.size, "files including build output");
console.log(count, "content errors");
if (count) process.exitCode = 1;
