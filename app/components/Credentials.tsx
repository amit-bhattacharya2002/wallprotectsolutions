import PreviewBadge from "@/app/components/PreviewBadge";
import { getStats, type StatId } from "@/app/data/stats";

export default function Credentials({ ids = [] }: { ids?: StatId[] }) {
  const stats = getStats(...ids);
  const columns = stats.length === 6
    ? "sm:grid-cols-2 lg:grid-cols-3"
    : stats.length === 3
      ? "sm:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]";

  return (
    <dl className={`grid gap-px overflow-hidden rounded-xl bg-white/10 ${columns}`}>
      {stats.map(stat => (
        <div className="flex flex-col-reverse justify-end gap-2 bg-[#10233F] p-6 text-white" key={stat.id}>
          <dt className={stat.label ? "text-sm text-white/80" : "sr-only"}>{stat.label || "Bonding"}</dt>
          <dd className="text-2xl font-semibold tracking-tight">{stat.display} {!stat.confirmed && <PreviewBadge />}</dd>
        </div>
      ))}
    </dl>
  );
}
