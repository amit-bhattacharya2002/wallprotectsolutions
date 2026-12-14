// Shared form definitions — used by the client renderer and the API route, so validation is identical.
// Sources: reviews/homepage.md §17, services.md §7, contact.md §2, on-site-measurement.md §2,
// quote.md §3, careers.md §4; DECISIONS.md §8. Edit inquiry types and routing here.
import { careerPaths, installerExperienceOptions } from "@/app/data/careers";

export type FormId = "inquiry" | "contact" | "quote" | "careers";

/** Recipient groups. Each maps to env var FORM_TO_<KEY>, falling back to FORM_TO_DEFAULT. */
export type RouteKey = "default" | "estimating" | "sales" | "support" | "careers";

export interface Option {
  value: string;
  label: string;
  /** Recipient group for this choice (select fields that drive routing). */
  route?: RouteKey;
  /** Extra guidance shown when this option is selected. */
  note?: string;
}

export type Values = Record<string, string | string[]>;

export interface FieldSpec {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "multiselect" | "date" | "time" | "url" | "file";
  required?: boolean | ((values: Values) => boolean);
  showIf?: (values: Values) => boolean;
  options?: Option[];
  autoComplete?: string;
  placeholder?: string;
  help?: string;
  multiple?: boolean;
  /** Layout hint: full width on desktop. */
  wide?: boolean;
}

export interface FormDefinition {
  id: FormId;
  /** Field whose selected option decides the recipient group. */
  routeField?: string;
  defaultRoute: RouteKey;
  submitLabel: string;
  fields: FieldSpec[];
}

export const MAX_TOTAL_UPLOAD_BYTES = 4 * 1024 * 1024;
export const ALLOWED_UPLOAD_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png", ".heic", ".heif", ".doc", ".docx"];
export const UPLOAD_ACCEPT = ALLOWED_UPLOAD_EXTENSIONS.join(",");
export const UPLOAD_HELP = "PDF, JPG, PNG, HEIC, DOC or DOCX, up to 4 MB in total. For larger drawing sets, paste a download link.";

const value = (values: Values, name: string) => {
  const v = values[name];
  return Array.isArray(v) ? v.join(",") : v ?? "";
};

// ---------------------------------------------------------------------------------------------
// Option lists
// ---------------------------------------------------------------------------------------------

/** Homepage and Services inquiry options (DECISIONS.md §8). */
export const inquiryOptions: Option[] = [
  { value: "tender-rfq", label: "Tender Invitation / RFQ", route: "estimating" },
  { value: "preconstruction-budget", label: "Preconstruction & Budget Pricing", route: "estimating" },
  { value: "architectural-specification", label: "Architectural & Specification Support", route: "support" },
  { value: "product-technical", label: "Product & Technical Inquiry", route: "sales" },
  { value: "facility-maintenance", label: "Facility Maintenance & Renovation", route: "support" },
  { value: "material-supply", label: "Material Supply Inquiry", route: "sales" },
  { value: "general", label: "General Inquiry", route: "default" },
];

export const siteVisitNote =
  "Depending on your project, our team can arrange a site visit to review existing conditions, discuss product options, confirm field measurements and coordinate installation requirements. Possible visit purposes: existing facility assessment; renovations and replacement materials; field measurements; product selection and samples; review of substrate and installation conditions; architectural specialty requirements. Submit your project details and we will determine the appropriate next steps.";

/** Contact inquiry types (contact.md §2 + on-site-measurement.md §2). */
export const contactInquiryOptions: Option[] = [
  { value: "project-quotation", label: "Project quotation / tender", route: "estimating" },
  { value: "product-material-sales", label: "Product or material sales", route: "sales" },
  { value: "architectural-specialties", label: "Architectural specialties & accessories", route: "sales" },
  { value: "technical-specification", label: "Technical / specification assistance", route: "support" },
  { value: "preconstruction-budget", label: "Preconstruction / budget", route: "estimating" },
  { value: "maintenance-repairs", label: "Maintenance / repairs", route: "support" },
  { value: "replacement-materials", label: "Replacement materials / components", route: "support" },
  { value: "existing-project", label: "Existing project", route: "default" },
  { value: "site-visit", label: "Request a Site Visit or Consultation", route: "default", note: siteVisitNote },
  { value: "general", label: "General inquiry", route: "default" },
];

/** Quote request types (quote.md §3–4). "Other" goes to the default (triage) recipient. */
export const quoteRequestOptions: Option[] = [
  { value: "competitive-tender", label: "Competitive tender", route: "estimating" },
  { value: "preliminary-budget", label: "Preliminary budget", route: "estimating" },
  { value: "supply-installation", label: "Supply & installation", route: "estimating" },
  { value: "material-supply", label: "Material supply only", route: "sales" },
  { value: "maintenance-replacements", label: "Maintenance / replacements", route: "support" },
  { value: "value-engineering", label: "Value engineering", route: "estimating" },
  { value: "other", label: "Other", route: "default" },
];

const toOptions = (labels: string[]): Option[] =>
  labels.map((label) => ({ value: label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), label }));

export const quoteIndustryOptions = toOptions([
  "Healthcare",
  "Education",
  "Institutional / government",
  "Commercial / retail",
  "Food service",
  "Industrial / agriculture",
  "Multi-residential",
  "Hospitality",
  "Other",
]);

export const quoteProductOptions = toOptions([
  "Wall protection",
  "Hygienic wall cladding",
  "FRP wall & ceiling panels",
  "FRL/decorative panels",
  "PVC liner",
  "Wet walls",
  "Stainless steel",
  "Handrails/crash rails",
  "Corner guards & door protection",
  "Washroom accessories",
  "Toilet partitions",
  "Cubicle tracks & curtains",
  "Expansion joints",
  "Entrance mats",
  "Other / help selecting products",
]);

export const timeZoneOptions = toOptions([
  "Pacific Time",
  "Mountain Time",
  "Central Time",
  "Eastern Time",
  "Atlantic Time",
  "Newfoundland Time",
]);

export const provinceOptions = toOptions([
  "British Columbia",
  "Alberta",
  "Saskatchewan",
  "Manitoba",
  "Ontario",
  "Quebec",
  "New Brunswick",
  "Nova Scotia",
  "Prince Edward Island",
  "Newfoundland and Labrador",
  "Yukon",
  "Northwest Territories",
  "Nunavut",
  "Outside Canada",
]);

const INSTALLER_PATH = careerPaths[0].title;

// ---------------------------------------------------------------------------------------------
// Shared fields
// ---------------------------------------------------------------------------------------------

const fullName: FieldSpec = { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" };
const email: FieldSpec = { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" };
const phone: FieldSpec = { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel" };
const postalCode: FieldSpec = {
  name: "postalCode",
  label: "Postal code / ZIP code",
  type: "text",
  required: true,
  autoComplete: "postal-code",
};
const attachments: FieldSpec = {
  name: "attachments",
  label: "Documents / photos",
  type: "file",
  multiple: true,
  help: UPLOAD_HELP,
  wide: true,
};

// ---------------------------------------------------------------------------------------------
// Forms
// ---------------------------------------------------------------------------------------------

export const forms: Record<FormId, FormDefinition> = {
  inquiry: {
    id: "inquiry",
    routeField: "inquiryType",
    defaultRoute: "default",
    submitLabel: "Send Inquiry",
    fields: [
      fullName,
      { name: "company", label: "Company name", type: "text", required: true, autoComplete: "organization" },
      email,
      phone,
      postalCode,
      { name: "inquiryType", label: "Nature of inquiry", type: "select", options: inquiryOptions },
      { name: "projectName", label: "Project name", type: "text" },
      { name: "projectLocation", label: "Project location", type: "text" },
      {
        name: "tenderClosingDate",
        label: "Tender closing date",
        type: "date",
        showIf: (v) => value(v, "inquiryType") === "tender-rfq",
      },
      { name: "timeline", label: "Desired timeline", type: "text", placeholder: "e.g. Installation spring 2027" },
      { name: "message", label: "Message", type: "textarea", required: true, wide: true },
      { ...attachments, label: "Drawings, specifications or photographs" },
      { name: "downloadLink", label: "Document download link", type: "url", wide: true, placeholder: "https://" },
    ],
  },

  contact: {
    id: "contact",
    routeField: "inquiryType",
    defaultRoute: "default",
    submitLabel: "Send Message",
    fields: [
      fullName,
      { name: "organization", label: "Organization", type: "text", autoComplete: "organization" },
      email,
      phone,
      postalCode,
      { name: "inquiryType", label: "Nature of inquiry", type: "select", required: true, options: contactInquiryOptions },
      { name: "projectNameLocation", label: "Project name / location", type: "text", wide: true },
      { name: "message", label: "Message", type: "textarea", required: true, wide: true },
      attachments,
    ],
  },

  quote: {
    id: "quote",
    routeField: "requestType",
    defaultRoute: "default",
    submitLabel: "Submit Quote Request",
    fields: [
      fullName,
      { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
      email,
      phone,
      { name: "requestType", label: "Request type", type: "select", required: true, options: quoteRequestOptions },
      {
        name: "projectName",
        label: "Project name",
        type: "text",
        required: (v) => !["material-supply", "maintenance-replacements"].includes(value(v, "requestType")),
        help: "Not required for material supply or maintenance requests.",
      },
      { name: "industry", label: "Industry", type: "select", options: quoteIndustryOptions },
      { name: "streetAddress", label: "Project street address", type: "text", autoComplete: "street-address" },
      { name: "city", label: "City", type: "text", required: true, autoComplete: "address-level2" },
      { name: "province", label: "Province / territory", type: "select", required: true, options: provinceOptions },
      { ...postalCode, label: "Postal code / ZIP code" },
      {
        name: "products",
        label: "Products",
        type: "multiselect",
        options: quoteProductOptions,
        wide: true,
        help: "Select all that apply.",
      },
      {
        name: "tenderClosingDate",
        label: "Tender closing date",
        type: "date",
        required: (v) => value(v, "requestType") === "competitive-tender",
        showIf: (v) => value(v, "requestType") === "competitive-tender",
      },
      {
        name: "tenderClosingTime",
        label: "Tender closing time",
        type: "time",
        showIf: (v) => value(v, "requestType") === "competitive-tender",
      },
      {
        name: "tenderTimeZone",
        label: "Time zone",
        type: "select",
        options: timeZoneOptions,
        showIf: (v) => value(v, "requestType") === "competitive-tender",
      },
      {
        name: "anticipatedSchedule",
        label: "Anticipated installation / delivery",
        type: "text",
        placeholder: "Date or schedule information",
      },
      { name: "quantity", label: "Quantity", type: "text", placeholder: "e.g. 1,200 sq. ft., 40 linear m, 12 units" },
      {
        name: "description",
        label: "Description / scope",
        type: "textarea",
        required: true,
        wide: true,
        help: "Include drawing references, specification sections or finish schedules where available.",
      },
      { ...attachments, label: "Supporting files" },
      { name: "downloadLink", label: "Document download link", type: "url", wide: true, placeholder: "https://" },
      { name: "referral", label: "How did you hear about us?", type: "text" },
    ],
  },

  careers: {
    id: "careers",
    defaultRoute: "careers",
    submitLabel: "Submit Application",
    fields: [
      fullName,
      email,
      { ...phone, label: "Phone number" },
      { name: "city", label: "City", type: "text", required: true, autoComplete: "address-level2" },
      { name: "position", label: "Position / career path", type: "select", required: true, options: [] },
      {
        name: "installerExperience",
        label: "Installation experience",
        type: "multiselect",
        options: toOptions(installerExperienceOptions),
        showIf: (v) => value(v, "position") === toOptions([INSTALLER_PATH])[0].value,
        wide: true,
        help: "Select any product categories you have installed.",
      },
      { name: "resume", label: "Résumé", type: "file", required: true, help: "PDF, DOC or DOCX. Résumé and cover letter up to 4 MB in total." },
      { name: "coverLetter", label: "Cover letter", type: "file" },
      { name: "message", label: "Relevant experience / message", type: "textarea", wide: true },
    ],
  },
};

/** Careers positions: career paths, any published job titles, plus expression of interest and other. */
export function careerPositionOptions(extraTitles: string[] = []): Option[] {
  const titles = [...new Set([...careerPaths.map((p) => p.title), ...extraTitles])];
  return [...toOptions(titles), { value: "expression-of-interest", label: "General expression of interest" }, { value: "other", label: "Other" }];
}

export function definitionFor(id: FormId, positionTitles: string[] = []): FormDefinition {
  const definition = forms[id];
  if (id !== "careers") return definition;
  return {
    ...definition,
    fields: definition.fields.map((field) =>
      field.name === "position" ? { ...field, options: careerPositionOptions(positionTitles) } : field,
    ),
  };
}

// ---------------------------------------------------------------------------------------------
// Validation (client and server)
// ---------------------------------------------------------------------------------------------

export interface FileInfo {
  field: string;
  name: string;
  size: number;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.\-/x]*(ext\.?\s*\d+)?$/i;
const POSTAL_RE = /^[A-Za-z0-9][A-Za-z0-9 \-]{1,9}$/;

export const isShown = (field: FieldSpec, values: Values) => !field.showIf || field.showIf(values);
export const isRequired = (field: FieldSpec, values: Values) =>
  isShown(field, values) && (typeof field.required === "function" ? field.required(values) : Boolean(field.required));

export function extensionOf(name: string) {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot).toLowerCase();
}

export function validate(definition: FormDefinition, values: Values, files: FileInfo[]): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const field of definition.fields) {
    if (!isShown(field, values)) continue;
    const raw = values[field.name];
    const text = Array.isArray(raw) ? raw.join(",") : (raw ?? "").trim();

    if (field.type === "file") {
      const count = files.filter((file) => file.field === field.name).length;
      if (isRequired(field, values) && count === 0) errors[field.name] = `Please attach your ${field.label.toLowerCase()}.`;
      continue;
    }

    if (!text) {
      if (isRequired(field, values)) errors[field.name] = `${field.label} is required.`;
      continue;
    }

    if (text.length > (field.type === "textarea" ? 5000 : 300)) {
      errors[field.name] = `${field.label} is too long.`;
    } else if (field.type === "email" && !EMAIL_RE.test(text)) {
      errors[field.name] = "Please enter a valid email address.";
    } else if (field.type === "tel" && (!PHONE_RE.test(text) || text.replace(/\D/g, "").length < 7)) {
      errors[field.name] = "Please enter a valid phone number, including area code.";
    } else if (field.name === "postalCode" && !POSTAL_RE.test(text)) {
      errors[field.name] = "Please enter a valid postal code or ZIP code.";
    } else if (field.type === "url" && !/^https?:\/\/\S+\.\S+/i.test(text)) {
      errors[field.name] = "Please enter a full link starting with https://";
    } else if ((field.type === "select" || field.type === "multiselect") && field.options) {
      const allowed = new Set(field.options.map((o) => o.value));
      const chosen = Array.isArray(raw) ? raw : [text];
      if (chosen.some((choice) => !allowed.has(choice))) errors[field.name] = `Please choose a valid ${field.label.toLowerCase()}.`;
    }
  }

  const fileFields = new Set(definition.fields.filter((f) => f.type === "file").map((f) => f.name));
  let total = 0;
  for (const file of files) {
    if (!fileFields.has(file.field)) continue;
    total += file.size;
    if (!ALLOWED_UPLOAD_EXTENSIONS.includes(extensionOf(file.name))) {
      errors[file.field] = `“${file.name}” is not an accepted file type. ${UPLOAD_HELP}`;
    }
  }
  if (total > MAX_TOTAL_UPLOAD_BYTES) {
    const field = files[files.length - 1]?.field ?? "attachments";
    errors[field] = `Attachments total ${(total / 1024 / 1024).toFixed(1)} MB. The limit is 4 MB; for larger files, paste a download link.`;
  }

  return errors;
}

/** Recipient group for a submission. */
export function routeFor(definition: FormDefinition, values: Values): RouteKey {
  if (!definition.routeField) return definition.defaultRoute;
  const field = definition.fields.find((f) => f.name === definition.routeField);
  const selected = values[definition.routeField];
  const option = field?.options?.find((o) => o.value === selected);
  return option?.route ?? definition.defaultRoute;
}
