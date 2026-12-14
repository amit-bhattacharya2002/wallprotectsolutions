import { isVisible } from "../lib/visibility";
export const staff = [
  {
    "name": "Beau — President / Business Development",
    "description": "Business development, major project inquiries and company relationships.",
    "confirmed": false
  },
  {
    "name": "Anya — Accounting / Administration",
    "description": "Accounts payable and receivable, invoices, payments and office administration.",
    "confirmed": false
  },
  {
    "name": "Cameron Michael — Project Management & Coordination",
    "description": "Active project scheduling, procurement, submittals and installation coordination.",
    "confirmed": false
  },
  {
    "name": "Glenn — Estimating & Preconstruction",
    "description": "Tenders, preliminary budgets, pricing and preconstruction inquiries.",
    "confirmed": false
  }
].filter(isVisible);
