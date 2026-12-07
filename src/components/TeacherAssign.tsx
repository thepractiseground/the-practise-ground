"use client";
import { useState } from "react";
import ClassroomShare from "@/components/ClassroomShare";
import { track } from "@/lib/progress";

interface Week { week: number; topic: string }

/**
 * "For teachers": assign one quiz as this week's set, to Google Classroom or
 * a class WhatsApp group. Teachers posting weekly is our strongest return loop.
 */
export default function TeacherAssign({ weeks, basePath, courseLabel }: { weeks: Week[]; basePath: string; courseLabel: string }) {
  const [week, setWeek] = useState(weeks[0]?.week ?? 1);
  const [copied, setCopied] = useState(false);
  const w = weeks.find((x) => x.week === week);
  const url = `https://www.thepractiseground.in${basePath}/${week}`;
  const title = `${courseLabel} · This week's set: ${w?.topic ?? `Week ${week}`}`;
  const message = `This week's practice (${courseLabel}): ${w?.topic ?? `Week ${week}`}. 25 questions with explanations, free, no sign-up. Finish it before our next class:\n${url}?utm_source=whatsapp&utm_medium=teacher&utm_campaign=weekly_set`;

  return (
    <div className="col-span-full bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
      <p className="font-bold text-brand-navy mb-1">Teachers: set this week&apos;s practice</p>
      <p className="text-sm text-gray-600 mb-3">Pick a quiz and post it to your class. Students need no account; each sees their own score and explanations.</p>
      <div className="flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor={`assign-${basePath}`}>Quiz to assign</label>
        <select
          id={`assign-${basePath}`}
          value={week}
          onChange={(e) => { setWeek(Number(e.target.value)); setCopied(false); }}
          className="border border-gray-300 rounded-xl px-3 py-2.5 text-sm max-w-full"
        >
          {weeks.map((x) => (
            <option key={x.week} value={x.week}>Week {x.week}: {x.topic}</option>
          ))}
        </select>
        <ClassroomShare url={url} title={title} body="Free practice quiz, 25 questions with explanations. No sign-up." location="teacher_assign" />
        <button
          onClick={async () => {
            try { await navigator.clipboard.writeText(message); setCopied(true); } catch { /* ignore */ }
            track("teacher_assign_copy", { path: `${basePath}/${week}` });
          }}
          className="bg-white text-gray-700 border border-gray-300 px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-50"
        >
          {copied ? "Copied" : "Copy message for WhatsApp"}
        </button>
      </div>
    </div>
  );
}
