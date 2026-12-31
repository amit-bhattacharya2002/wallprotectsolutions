import { SHOW_UNCONFIRMED } from "@/app/lib/visibility";

export default function PreviewBadge() {
  if (!SHOW_UNCONFIRMED) return null;
  return <small className="inline-block rounded bg-slate-100 px-2 py-0.5 align-middle text-[10px] font-medium normal-case leading-tight tracking-normal text-slate-600">Preview — awaiting confirmation</small>;
}
