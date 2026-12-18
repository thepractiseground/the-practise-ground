import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgressMark from "@/components/ProgressMark";
import ClassroomShare from "@/components/ClassroomShare";
import PrintPlanButton from "@/components/PrintPlanButton";
import { BUNDLES, getBundle, weekLabel, totalQuestions, thirtyDayPlan, CRASH_STUDY_DAYS, type RevisionBundle } from "@/data/board-revision";
import { fitDescription } from "@/lib/meta";

const SITE = "https://www.thepractiseground.in";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BUNDLES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = getBundle(slug);
  if (!b) return {};
  const url = `${SITE}/board-exam-revision/${b.slug}`;
  return {
    title: b.metaTitle,
    description: fitDescription(b.metaDescription),
    keywords: b.keywords,
    alternates: { canonical: url },
    openGraph: { title: b.metaTitle, description: b.metaDescription, url, siteName: "The Practise Ground", locale: "en_IN", type: "website" },
  };
}

function QuizLink({ b, week, chapter }: { b: RevisionBundle; week: number; chapter?: string }) {
  const href = `${b.base}/${week}`;
  return (
    <li>
      <Link href={href} className="block bg-white hover:bg-orange-50 border border-gray-200 rounded-lg px-3 py-2 transition-colors">
        <span className="text-xs font-bold text-brand-orange mr-2">Week {week}</span>
        <span className="text-gray-800">{weekLabel(b, week, chapter)}</span>
        <ProgressMark path={href} />
      </Link>
    </li>
  );
}

export default async function BundlePage({ params }: Props) {
  const { slug } = await params;
  const b = getBundle(slug);
  if (!b) notFound();

  const url = `${SITE}/board-exam-revision/${b.slug}`;
  const chapterByName = Object.fromEntries(b.chapters.map((c) => [c.name, c]));
  const quizCount = b.chapters.reduce((s, c) => s + c.weeks.length, 0);
  const totalQ = totalQuestions(b);
  // A revision test belongs in the plan week where the last of its chapters is studied.
  const revisionWeekOf = new Map<number, number>();
  b.plan.forEach((p, i) =>
    p.chapters.forEach((n) => (chapterByName[n]?.revisions ?? []).forEach((r) => revisionWeekOf.set(r, i))),
  );

  const days = thirtyDayPlan(b);
  const weekLinks = (weeks: number[]) =>
    weeks.map((w, j) => (
      <span key={w}>
        {j > 0 && ", "}
        <Link href={`${b.base}/${w}`} className="text-brand-orange font-semibold hover:underline">{w}</Link>
      </span>
    ));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: b.metaTitle,
      url,
      description: fitDescription(b.metaDescription),
      isPartOf: { "@type": "WebSite", name: "The Practise Ground", url: SITE },
      educationalLevel: `Class ${b.grade}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: b.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Board Exam Revision", item: `${SITE}/board-exam-revision` },
        { "@type": "ListItem", position: 3, name: b.title, item: url },
      ],
    },
  ];

  return (
    <div className="bg-theme-gradient min-h-screen">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <section className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
            <Link href="/" className="text-brand-orange hover:underline">Home</Link>
            <span>→</span>
            <Link href="/board-exam-revision" className="text-brand-orange hover:underline">Board Exam Revision</Link>
            <span>→</span>
            <span className="text-gray-800 font-medium">{b.title}</span>
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-orange mb-2">CBSE board exam revision</p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {b.title} <span className="text-brand-orange">Revision</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">{b.intro}</p>
          <p className="text-blue-200 mt-3">
            {b.chapters.length} chapters · {quizCount} chapter quizzes · {totalQ.toLocaleString("en-IN")} questions with explanations · free, no sign-up
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#plan" className="bg-brand-orange hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl">6-week plan</a>
            <a href="#plan-30" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl">Only 30 days left?</a>
            <a href="#chapters" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl">Chapter-wise quizzes</a>
            <a href="#papers" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl">Practice papers</a>
            <ClassroomShare
              url={url}
              title={`${b.title} board exam revision`}
              body={`Chapter-wise ${b.title} quizzes with explanations and a printable 6-week revision plan.`}
              location={`board_revision_${b.slug}`}
              variant="onDark"
              className="px-5"
            />
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Plan */}
        <section id="plan" className="scroll-mt-20">
          <div id="print-plan" className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">6-week {b.title} revision plan</h2>
                <p className="text-gray-700 mt-1">
                  Start about six weeks before your paper. Do two or three quizzes a day, read the explanation for every question you get wrong, and tick each box when you finish.
                </p>
              </div>
              <div className="no-print">
                <PrintPlanButton label="Print this plan" location={`board_revision_${b.slug}`} />
              </div>
            </div>
            <ol className="space-y-4">
              {b.plan.map((p, i) => {
                const chs = p.chapters.map((n) => chapterByName[n]).filter(Boolean);
                const revs = [...revisionWeekOf].filter(([, w]) => w === i).map(([r]) => r).sort((x, y) => x - y);
                return (
                  <li key={i} className="border-l-4 border-brand-orange pl-4" style={{ breakInside: "avoid" }}>
                    <p className="font-bold text-brand-navy">Week {i + 1}: {p.chapters.join(", ")}</p>
                    <p className="text-gray-700 text-sm mt-1">
                      ☐ Chapter quizzes:{" "}
                      {chs.map((c) => (c.weeks.length > 1 ? `${c.weeks[0]}–${c.weeks[c.weeks.length - 1]}` : `${c.weeks[0]}`)).join(", ")}
                      {revs.length > 0 && <> &nbsp; ☐ Revision test{revs.length > 1 ? "s" : ""}: {revs.join(", ")}</>}
                    </p>
                  </li>
                );
              })}
              <li className="border-l-4 border-brand-navy pl-4" style={{ breakInside: "avoid" }}>
                <p className="font-bold text-brand-navy">Week 6: Mixed papers and your mistakes</p>
                <p className="text-gray-700 text-sm mt-1">
                  ☐ {b.finalWeeks.length > 1 ? "Practice papers" : "Final paper"}: {b.finalWeeks.join(" and ")} &nbsp; ☐ Retake any quiz where you scored under 70% &nbsp; ☐ Re-read your notes on the chapters you found hardest
                </p>
              </li>
            </ol>
            <p className="text-xs text-gray-500 mt-5">
              Quiz numbers are week numbers on {SITE.replace("https://", "")}{b.base}. Free practice from The Practise Ground.
            </p>
          </div>
        </section>

        {/* 30-day plan */}
        <section id="plan-30" className="scroll-mt-20">
          <div id="print-plan-30" className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">Only 30 days left? A 30-day {b.title} plan</h2>
                <p className="text-gray-700 mt-1">
                  Every chapter quiz once, about two a day (around 40 minutes) for {CRASH_STUDY_DAYS} days, then {b.finalWeeks.length > 1 ? "two practice papers" : "a mixed paper"} and retakes. Read the explanation for every question you get wrong, and tick each day when you finish.
                </p>
              </div>
              <div className="no-print">
                <PrintPlanButton label="Print the 30-day plan" location={`board_revision_${b.slug}`} targetId="print-plan-30" />
              </div>
            </div>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {days.map((d) => (
                <li
                  key={d.day}
                  className={`border-l-4 pl-3 py-1 text-sm ${d.day > CRASH_STUDY_DAYS ? "border-brand-navy" : "border-brand-orange"}`}
                  style={{ breakInside: "avoid" }}
                >
                  <span className="font-bold text-brand-navy">☐ Day {d.day}: </span>
                  {d.items.map((it, k) => (
                    <span key={k} className="text-gray-800">
                      {k > 0 && "; "}
                      {it.chapter ? <>{it.chapter}, quiz{it.weeks.length > 1 ? "zes" : ""} </> : it.revision ? <>Revision test{it.weeks.length > 1 ? "s" : ""} </> : <>{b.finalWeeks.length > 1 ? "Practice paper" : "Mixed paper"} </>}
                      {weekLinks(it.weeks)}
                    </span>
                  ))}
                  {d.note && <span className="text-gray-700">{d.items.length > 0 ? ". " : ""}{d.note}</span>}
                </li>
              ))}
            </ol>
            <p className="text-xs text-gray-500 mt-5">
              Quiz numbers are week numbers on {SITE.replace("https://", "")}{b.base}. Free practice from The Practise Ground.
            </p>
          </div>
        </section>

        {/* Chapters */}
        <section id="chapters" className="scroll-mt-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy mb-2">Chapter-wise {b.title} MCQs</h2>
          <p className="text-gray-700 mb-5">
            Each quiz has 25 questions with an explanation for every answer. A tick appears on quizzes you have finished on this device.
          </p>
          <div className="space-y-6">
            {b.chapters.map((c, i) => (
              <div key={c.name} className="bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5">
                <h3 className="text-lg font-bold text-brand-navy mb-3">
                  <span className="text-brand-orange mr-2">{i + 1}.</span>{c.name}
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {c.weeks.map((w) => <QuizLink key={w} b={b} week={w} chapter={c.name} />)}
                </ul>
                {c.revisions && c.revisions.length > 0 && (
                  <p className="text-sm text-gray-600 mt-3">
                    Revision test:{" "}
                    {c.revisions.map((r, j) => (
                      <span key={r}>
                        {j > 0 && ", "}
                        <Link href={`${b.base}/${r}`} className="text-brand-orange font-semibold hover:underline">Week {r}</Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Papers */}
        <section id="papers" className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-brand-navy mb-3">Mixed revision and practice papers</h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {b.finalWeeks.map((w) => <QuizLink key={w} b={b} week={w} />)}
          </ul>
        </section>

        {/* Tips */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-3">Tips for the {b.title} board paper</h2>
          <ul className="space-y-2 text-gray-800 leading-relaxed list-disc list-inside">
            {b.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        {/* Other bundles */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Other revision bundles</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {BUNDLES.filter((x) => x.slug !== b.slug).map((x) => (
              <Link key={x.slug} href={`/board-exam-revision/${x.slug}`} className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">
                {x.title} revision
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {b.faqs.map((f) => (
              <details key={f.q} className="bg-white border border-gray-200 rounded-xl p-4">
                <summary className="font-semibold text-brand-navy cursor-pointer">{f.q}</summary>
                <p className="text-gray-700 mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
