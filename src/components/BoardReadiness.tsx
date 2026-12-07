"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { readProgress, normalisePath, track } from "@/lib/progress";
import type { BoardUnit } from "@/data/board-units";

interface Row {
  unit: BoardUnit;
  score: number; // 0..1, mean of best scores over the unit's weeks (unattempted = 0)
  done: number;
  nextWeek: number | null;
}

function tier(score: number, done: number) {
  if (done === 0) return { label: "Not started", cls: "bg-gray-100 text-gray-600" };
  if (score >= 0.8) return { label: "Gold", cls: "bg-yellow-100 text-yellow-800" };
  if (score >= 0.6) return { label: "Silver", cls: "bg-slate-200 text-slate-800" };
  return { label: "Bronze", cls: "bg-orange-100 text-orange-800" };
}

/**
 * Class 10 board readiness: each unit's board marks x the student's best
 * scores on the TPG quizzes for that unit. Read from this device only.
 */
export default function BoardReadiness({ units, basePath, subjectLabel }: { units: BoardUnit[]; basePath: string; subjectLabel: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);

  useEffect(() => {
    const p = readProgress();
    setRows(
      units.map((unit) => {
        let sum = 0, done = 0;
        let nextWeek: number | null = null;
        let lowest = Infinity;
        for (const w of unit.weeks) {
          const e = p[normalisePath(`${basePath}/${w}`)];
          if (e) { sum += e.best; done++; }
          const best = e ? e.best : -1;
          if (best < 80 && best < lowest) { lowest = best; nextWeek = w; }
        }
        return { unit, score: sum / 100 / unit.weeks.length, done, nextWeek };
      })
    );
  }, [units, basePath]);

  const total = units.reduce((s, u) => s + u.marks, 0);
  const ready = rows ? Math.round(rows.reduce((s, r) => s + r.unit.marks * r.score, 0)) : 0;
  const started = rows?.some((r) => r.done > 0);
  // Biggest gain: most marks still to win.
  const focus = rows ? [...rows].filter((r) => r.nextWeek !== null).sort((a, b) => b.unit.marks * (1 - b.score) - a.unit.marks * (1 - a.score))[0] : undefined;

  return (
    <div className="col-span-full bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-500">Board readiness · {subjectLabel}</p>
          <p className="text-3xl font-bold text-brand-navy">
            {started ? ready : 0}<span className="text-lg text-gray-500"> / {total} marks</span>
          </p>
        </div>
        {focus && focus.nextWeek !== null && (
          <Link
            href={`${basePath}/${focus.nextWeek}`}
            onClick={() => track("readiness_focus_click", { unit: focus.unit.name, week: focus.nextWeek })}
            className="bg-brand-orange text-white px-5 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
          >
            Biggest gain: {focus.unit.name} (Week {focus.nextWeek}) →
          </Link>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-5">
        <div className="bg-brand-navy h-2 rounded-full transition-all" style={{ width: `${total ? (ready / total) * 100 : 0}%` }} />
      </div>
      <ul className="divide-y divide-gray-100">
        {(rows ?? units.map((unit) => ({ unit, score: 0, done: 0, nextWeek: null }))).map((r) => {
          const t = tier(r.score, r.done);
          return (
            <li key={r.unit.name} className="py-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-gray-800 min-w-44">{r.unit.name}</span>
              <span className="text-xs text-gray-500">{r.unit.marks} marks · {r.done}/{r.unit.weeks.length} quizzes · {Math.round(r.score * 100)}%</span>
              <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${t.cls}`}>{t.label}</span>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-gray-500 mt-4">
        How it works: each unit&apos;s board marks (CBSE theory paper of {total}) × your best scores on its quizzes here. Gold is 80%+ across the unit.
        It shows what to practise next; it is not a predicted exam mark. Saved on this device only.
      </p>
    </div>
  );
}
