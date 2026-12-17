"use client";

import { useState } from "react";
import type { ListedSchool } from "@/data/school-listings";

const STATUS_STYLE: Record<string, string> = {
  Open: "bg-emerald-100 text-emerald-800",
  "Opening soon": "bg-amber-100 text-amber-800",
  Closed: "bg-gray-100 text-gray-600",
};

function host(url: string) {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function href(url: string) {
  return url.startsWith("http") ? url : `https://${url}`;
}

export default function SchoolTownTabs({ towns, schools }: { towns: string[]; schools: ListedSchool[] }) {
  const withCounts = towns
    .map((t) => ({ t, n: schools.filter((s) => s.town === t).length }))
    .filter((x) => x.n > 0);
  const [town, setTown] = useState<string | null>(null);
  const shown = [...schools]
    .filter((s) => town === null || s.town === town)
    .sort((a, b) => a.name.localeCompare(b.name));

  const tab = "px-4 py-2 rounded-xl text-sm font-bold transition-colors";
  return (
    <div>
      <div role="tablist" aria-label="Filter schools by town" className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          role="tab"
          aria-selected={town === null}
          onClick={() => setTown(null)}
          className={`${tab} ${town === null ? "bg-brand-navy text-white" : "bg-white text-brand-navy hover:bg-orange-50"}`}
        >
          All towns <span className="opacity-60 font-medium">{schools.length}</span>
        </button>
        {withCounts.map(({ t, n }) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={town === t}
            onClick={() => setTown(t)}
            className={`${tab} ${town === t ? "bg-brand-navy text-white" : "bg-white text-brand-navy hover:bg-orange-50"}`}
          >
            {t} <span className="opacity-60 font-medium">{n}</span>
          </button>
        ))}
      </div>

      <ul className="grid md:grid-cols-2 gap-4">
        {shown.map((s) => (
          <li key={s.name + s.town} className="bg-white rounded-2xl p-5 flex flex-col">
            <div className="flex items-start justify-between gap-3 mb-1">
              <h3 className="text-lg font-bold text-brand-navy leading-snug">{s.name}</h3>
              {s.admissionsStatus && (
                <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[s.admissionsStatus]}`}>
                  Admissions {s.admissionsStatus.toLowerCase()}
                </span>
              )}
            </div>
            <p className="text-sm text-brand-orange font-semibold mb-3">
              {s.town} · {s.boards.join(", ")}
            </p>
            <dl className="text-sm text-gray-700 space-y-1.5 flex-1">
              <div className="flex gap-2">
                <dt className="sr-only">Address</dt>
                <dd>{s.address}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-gray-500 shrink-0">Email</dt>
                <dd><a href={`mailto:${s.email}`} className="text-brand-navy underline break-all">{s.email}</a></dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-gray-500 shrink-0">Website</dt>
                <dd><a href={href(s.website)} target="_blank" rel="noopener" className="text-brand-navy underline break-all">{host(s.website)}</a></dd>
              </div>
            </dl>
            {s.admissionsUrl && (
              <a
                href={href(s.admissionsUrl)}
                target="_blank"
                rel="noopener"
                className="mt-4 self-start bg-brand-orange hover:bg-orange-600 text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors"
              >
                Admissions page →
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
