import Link from "next/link";
import ProgressMark from "@/components/ProgressMark";

/** Split "Integrals - Integration by Parts" into a chapter label and a title. */
function splitTopic(topic: string): { chapter: string | null; title: string } {
  const m = topic.match(/^(.{2,40}?)\s+[-–—]\s+(.+)$/);
  return m ? { chapter: m[1], title: m[2] } : { chapter: null, title: topic };
}

/** One week on a subject/level hub page. Same layout everywhere, so titles line up. */
export default function WeekCard({
  href,
  week,
  topic,
  count,
}: {
  href: string;
  week: number;
  topic: string;
  count: number;
}) {
  const { chapter, title } = splitTopic(topic);
  return (
    <Link
      href={href}
      className="tpg-weekcard group bg-white rounded-xl p-4 h-full flex flex-col transition-transform hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-3">
        <span className="tpg-weeknum shrink-0 w-10 h-10 rounded-lg text-sm font-bold flex items-center justify-center" aria-label={`Week ${week}`}>
          {week}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 truncate">
            {chapter ?? `Week ${week}`}
          </p>
          <h3 className="text-[15px] font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-brand-orange transition-colors">
            {title}
          </h3>
        </div>
      </div>
      <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-xs text-gray-500">
        <span>{count} questions</span>
        <ProgressMark path={href} compact />
      </div>
    </Link>
  );
}
