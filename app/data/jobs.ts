// Current job postings — reviews/careers.md §4. Separate from career paths (careers page).
// To publish: add a posting, set published: true and confirmed: true. BC Pay Transparency Act:
// public postings must include the expected pay range, so compensationRange is required.
// Staff create/edit without a developer requires a CMS; recorded as a gap in the report.
import { isVisible } from "../lib/visibility";

export interface Job {
  slug: string;
  title: string;
  location: string;
  employmentType: string;
  compensationRange: string;
  duties: string[];
  qualifications: string[];
  /** Only list benefits Beau has confirmed. */
  benefits?: string[];
  published: boolean;
  confirmed: boolean;
}

const postings: Job[] = [];

export const jobs: Job[] = postings.filter((job) => job.published && isVisible(job));
