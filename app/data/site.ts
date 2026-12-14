import { isVisible } from "../lib/visibility";

export const SITE_URL = "https://www.frpinstallations.com";
export const site = {
  legalName: "FRP Installations Inc.",
  brand: "Wall Protection Solutions",
  phone: "604-715-9469",
  email: "info@frpinstallations.com",
  hours: "Mon–Fri 8am–5pm Pacific Time",
  visits: "By appointment only",
  description: "Specialized supply and installation of wall protection, hygienic wall cladding and architectural specialty products for healthcare, institutional and commercial construction across British Columbia and beyond.",
  badges: [
    {name: "VRCA", confirmed: true},
    {name: "Procore Construction Network", confirmed: true},
    {name: "WorkSafeBC registered", confirmed: true},
    {name: "Bonding Facility Established", confirmed: true},
    {name: "BCWCA", confirmed: false},
  ].filter(isVisible),
};
const office = { streetAddress: "Unit 503 – 19100 Airport Way", addressLocality: "Pitt Meadows", addressRegion: "BC", postalCode: "V3Y 0E2", addressCountry: "CA", confirmed: false };
export const address = isVisible(office) ? office : undefined;
export const officeLabel = address && `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`;
export const closing = {
  eyebrow: "LET’S WORK TOGETHER",
  title: "Your next project. Our specialized expertise.",
  intro: "From design development and preliminary budgets to procurement, installation and project closeout, we provide coordinated contracting and wall protection services for healthcare, institutional and commercial construction projects.",
  contactHref: "/contact",
  quoteHref: "/quote",
  quote: "Request a Quote", contact: "Discuss a Project",
};
