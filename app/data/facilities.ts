import { isVisible } from "../lib/visibility";

/**
 * Healthcare facility experience. One editable source for the About and
 * Healthcare pages. Facilities are evidence of project experience, not of
 * direct contractual relationships or endorsements.
 *
 * `confirmed: false` items render only when NEXT_PUBLIC_SHOW_UNCONFIRMED=true.
 */
export type FacilityGroup = "hospital" | "cancer-care";

export interface Facility {
  name: string;
  group: FacilityGroup;
  projectSlug?: string;
  confirmed: boolean;
  needsConfirmation?: string;
}

const facilityRecords: Facility[] = [
  { name: "Vancouver General Hospital", group: "hospital", projectSlug: "vgh-endoscopy", confirmed: true },
  { name: "Lions Gate Hospital", group: "hospital", projectSlug: "lions-gate-hospital-angiography-upgrade", confirmed: true },
  { name: "Royal Columbian Hospital", group: "hospital", confirmed: true },
  { name: "Surrey Memorial Hospital", group: "hospital", confirmed: true },
  { name: "Abbotsford Regional Hospital", group: "hospital", confirmed: true },
  { name: "Peace Arch Hospital", group: "hospital", projectSlug: "peace-arch", confirmed: true },
  { name: "Richmond Hospital", group: "hospital", confirmed: true },
  { name: "UBC Hospital", group: "hospital", confirmed: true },
  { name: "St. Joseph’s Hospital", group: "hospital", confirmed: true },
  { name: "Langley Memorial Hospital", group: "hospital", confirmed: true },
  { name: "Royal Jubilee Hospital", group: "hospital", confirmed: true },
  { name: "Mission Memorial Hospital", group: "hospital", confirmed: true },
  { name: "Vernon Jubilee Hospital", group: "hospital", confirmed: false, needsConfirmation: "Added in Dec 2026 review; verify name, participation and status." },
  { name: "Chilliwack General Hospital", group: "hospital", confirmed: false, needsConfirmation: "Added in Dec 2026 review; verify name, participation and status." },
  { name: "Delta Hospital", group: "hospital", confirmed: false, needsConfirmation: "Added in Dec 2026 review; verify name, participation and status." },
  { name: "BC Cancer – Vancouver", group: "cancer-care", projectSlug: "bc-cancer-agency-x-ray-room", confirmed: true },
  { name: "BC Cancer – Surrey", group: "cancer-care", confirmed: true },
];

export const facilities = facilityRecords.filter(isVisible);
export const facilityGroupLabels: Record<FacilityGroup, string> = {
  hospital: "Hospitals & major healthcare facilities",
  "cancer-care": "Cancer care",
};

/** Featured separately from the hospital list. */
export const lilys = {
  name: "Lily’s Community Health Centre",
  projectSlug: "dtes",
};

export const healthAuthorities = [
  "Fraser Health",
  "Vancouver Coastal Health",
  "Interior Health",
  "Island Health",
  "Northern Health",
];

/** "Additional healthcare experience" (About §10). The first item is built from the shared primary-care stat. */
export const additionalHealthcareExperience = [
  "Long-term care facilities.",
  "Mental health and specialized care facilities.",
  "Private healthcare facilities.",
];

/** Urgent & primary care portfolio by general contractor (Healthcare §3). */
export interface PrimaryCarePackage {
  name: string;
  projectSlug?: string;
  confirmed?: boolean;
}
export interface PrimaryCareRow {
  gc: string;
  packages: PrimaryCarePackage[];
  confirmed: boolean;
  needsConfirmation?: string;
}

const primaryCareRecords: PrimaryCareRow[] = [
  {
    gc: "KDS",
    confirmed: true,
    packages: [
      { name: "Surrey Newton", projectSlug: "surrey-newton-urgent-and-primary-care-centre" },
      { name: "Chilliwack (phase 1)", projectSlug: "chilliwack-urgent-and-primary-care-center" },
      { name: "Mission" },
      { name: "Port Coquitlam" },
      { name: "Cloverdale" },
      { name: "Port Moody UPCCs", projectSlug: "port-moody-urgent-and-primary-care-center" },
    ],
  },
  {
    gc: "CDC",
    confirmed: true,
    packages: [
      { name: "East Richmond" },
      { name: "Burnaby Edmonds" },
      { name: "Langley", projectSlug: "langley-urgent-and-primary-care-center" },
      { name: "South Surrey UPCCs" },
      { name: "Delta PCN" },
    ],
  },
  { gc: "Tectonica", confirmed: true, packages: [{ name: "Nanaimo" }, { name: "Ucluelet" }, { name: "Duncan UPCCs" }] },
  { gc: "Chandos", confirmed: true, packages: [{ name: "Cranbrook" }, { name: "Vancouver Southeast UPCCs" }] },
  { gc: "True", confirmed: true, packages: [{ name: "Kamloops UPCC" }] },
  { gc: "SAWW", confirmed: true, needsConfirmation: "Confirm contract status and GC for Williams Lake PCN.", packages: [{ name: "Vernon UPCC" }, { name: "Williams Lake PCN", confirmed: false }] },
  { gc: "Confirm contractor", confirmed: false, needsConfirmation: "GC not yet confirmed.", packages: [{ name: "Chilliwack UPCC phase 2" }, { name: "Seymour Clinic" }] },
];

export const primaryCarePortfolio = primaryCareRecords
  .filter(isVisible)
  .map((row) => ({ ...row, packages: row.packages.filter(isVisible) }))
  .filter((row) => row.packages.length > 0);
