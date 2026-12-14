// Display helpers for project records. Safe for client components: imports no project data.
import type { Project } from "@/app/data/projects";
import { getIndustry } from "@/app/data/industries";
import { product } from "@/app/data/products";

/** Project fields that may reach the browser (no internal confirmation notes). */
export type PublicProject = Omit<Project, "needsConfirmation" | "confirmed">;

type Displayable = Pick<Project, "industries" | "productCategories" | "city" | "region">;

/** Primary industry name for eyebrows and cards. */
export const projectIndustryLabel = (project: Pick<Project, "industries">) => getIndustry(project.industries[0]).name;

/** Product category names, in record order. */
export const projectProductNames = (project: Pick<Project, "productCategories">) =>
  project.productCategories.map((id) => product(id).name);

/** "City, BC" style label for cards and details. */
export function projectLocation(project: Pick<Displayable, "city" | "region">) {
  if (project.city) return `${project.city}, BC`;
  return project.region ? `${project.region}, BC` : "British Columbia";
}
