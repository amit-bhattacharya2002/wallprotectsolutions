import type { MetadataRoute } from "next";
import { cities } from "./data/cities";
import { manufacturersWithPages } from "./data/manufacturers";
import { products } from "./data/products";
import { getAllProjectSlugs } from "./data/projects";
import { resourceArticles } from "./data/resources";
import { services } from "./data/services";
import { SITE_URL } from "./data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/careers", "/city", "/contact", "/faq", "/healthcare", "/industries",
    "/manufacturers", "/pre-construction", "/privacy-policy", "/projects", "/quote",
    "/resources", "/services", "/systems", "/wall-protection", "/why-wall-protection",
    ...services.map(s => s.href),
    ...products.map(p => p.route),
    ...manufacturersWithPages.map(m => `/wall-protection/manufacturers/${m.slug}`),
    ...cities.map(c => `/city/${c.slug}`),
    ...getAllProjectSlugs().map(slug => `/projects/${slug}`),
    ...resourceArticles.map(a => `/resources/${a.slug}`),
  ];
  return paths.map(path => ({url: new URL(path, SITE_URL).href}));
}
