/** Row of small stat chips for a quiz hub hero (on the navy background). */
export default function HubStats({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-2 mb-5" aria-label="About these quizzes">
      {items.map((t) => (
        <li key={t} className="tpg-hubstat text-sm font-semibold text-white bg-white/10 border border-white/25 rounded-full px-3.5 py-1">
          {t}
        </li>
      ))}
    </ul>
  );
}
