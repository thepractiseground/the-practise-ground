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

type Props = { towns: string[]; schools: ListedSchool[]; checkUrl: string; placeNoun?: string };

export default function SchoolTownTabs({ towns, schools, checkUrl, placeNoun = "town" }: Props) {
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
      <div role="tablist" aria-label={`Filter schools by ${placeNoun}`} className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          role="tab"
          aria-selected={town === null}
          onClick={() => setTown(null)}
          className={`${tab} ${town === null ? "bg-brand-navy text-white" : "bg-white text-brand-navy hover:bg-orange-50"}`}
        >
          All {placeNoun}s <span className="opacity-60 font-medium">{schools.length}</span>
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
        {shown.map((s) => {
          const v = s.verified;
          return (
            <li key={s.affiliationNo} className="bg-white rounded-2xl p-5 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h3 className="text-lg font-bold text-brand-navy leading-snug">{s.name}</h3>
                {v?.admissionsStatus && (
                  <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[v.admissionsStatus]}`}>
                    Admissions {v.admissionsStatus.toLowerCase()}
                  </span>
                )}
              </div>
              <p className="text-sm text-brand-orange font-semibold mb-3">
                {s.town} · {s.boards.join(", ")} · {s.classes}
              </p>
              <dl className="text-sm text-gray-700 space-y-1.5 flex-1">
                <div>
                  <dt className="sr-only">Address</dt>
                  <dd>{s.address}</dd>
                </div>
                {v?.email && (
                  <div className="flex gap-2">
                    <dt className="font-semibold text-gray-500 shrink-0">Email</dt>
                    <dd><a href={`mailto:${v.email}`} className="text-brand-navy underline break-all">{v.email}</a></dd>
                  </div>
                )}
                {s.website && (
                  <div className="flex gap-2">
                    <dt className="font-semibold text-gray-500 shrink-0">Website</dt>
                    <dd><a href={href(s.website)} target="_blank" rel="noopener" className="text-brand-navy underline break-all">{host(s.website)}</a></dd>
                  </div>
                )}
              </dl>

              {v?.admissionsUrl && (
                <a
                  href={href(v.admissionsUrl)}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 self-start bg-brand-orange hover:bg-orange-600 text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors"
                >
                  Admissions page →
                </a>
              )}

              <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                {v ? (
                  <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700">
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified by the school
                  </span>
                ) : (
                  <>
                    <span className="text-gray-500">From CBSE records · Affiliation no. {s.affiliationNo}</span>
                    <a href={checkUrl} className="font-bold text-brand-orange hover:underline">Your school? Check your details →</a>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
