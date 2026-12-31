import PreviewBadge from "@/app/components/PreviewBadge";
import { officeLabel } from "@/app/data/site";

export default function OfficeAddress() {
  return officeLabel ? (
    <a className="block underline underline-offset-4" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeLabel)}`}>{officeLabel} <PreviewBadge /></a>
  ) : null;
}
