import Link from "next/link";
import type { Metadata } from "next";
import SchoolTownTabs from "@/components/SchoolTownTabs";
import { TUMAKURU as CITY, LISTING_FORM_URL, MIN_SCHOOLS_TO_INDEX } from "@/data/school-listings";
import { fitDescription } from "@/lib/meta";

const BASE = "https://www.thepractiseground.in";
const URL = `${BASE}/schools/${CITY.slug}`;
const TITLE = `Schools in ${CITY.name}: List by Town with Admissions Links`;
const n = CITY.schools.length;
const townsListed = CITY.towns.filter((t) => CITY.schools.some((s) => s.town === t));

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(
    `Schools in ${CITY.name}, Tiptur, Sira, Gubbi, Kunigal and nearby towns, with address, email, website and admissions links, as confirmed by each school. Free for schools, no rankings.`
  ),
  keywords: [
    `schools in ${CITY.name.toLowerCase()}`, "schools in tumkur", "cbse schools in tumkur", "schools in tiptur",
    "schools in sira", "schools in gubbi", "tumkur school admissions", "best schools in tumkur",
  ],
  alternates: { canonical: URL },
  robots: n >= MIN_SCHOOLS_TO_INDEX ? undefined : { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: fitDescription(`Schools in ${CITY.district}, listed by town with admissions links. Free, no rankings.`),
    url: URL,
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
  },
};

const getListed = LISTING_FORM_URL || `mailto:hello@thepractiseground.in?subject=${encodeURIComponent(`List our school on the ${CITY.name} page`)}`;

const faqs: { q: string; a: string }[] = [
  { q: "How are schools chosen for this list?", a: `Every school here asked to be listed and confirmed its own details through our form. We do not rank schools, and the list is in alphabetical order.` },
  { q: "Is this every school in Tumakuru?", a: `No. It shows only schools that have confirmed their details with us, and we add more as they reply. For a full list of CBSE schools, use CBSE's official school directory at saras.cbse.gov.in.` },
  { q: "Do schools pay to be listed?", a: "No. Listing is free, and there is no paid placement. Schools can ask us to update or remove their listing at any time." },
  { q: "How do I check a school's board affiliation?", a: "Ask the school for its affiliation number and check it on the board's own website: CBSE's school directory (saras.cbse.gov.in) for CBSE schools, or CISCE (cisce.org) for ICSE and ISC schools." },
  { q: "Who runs this page?", a: "The Practise Ground, a free study website for Classes 5–12 with quizzes and revision guides aligned to NCERT. Students at any school are welcome to use it." },
];

const jsonLd = [
  ...(n > 0
    ? [{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `Schools in ${CITY.name}`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: n,
        itemListElement: [...CITY.schools]
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "School",
              name: s.name,
              email: s.email,
              url: s.website.startsWith("http") ? s.website : `https://${s.website}`,
              address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: s.town, addressRegion: "Karnataka", addressCountry: "IN" },
            },
          })),
      }]
    : []),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: `Schools in ${CITY.name}`, item: URL },
    ],
  },
];

const BADGE_CODE = `<a href="${URL}"><img src="${BASE}/badges/listed-on-tpg.svg" alt="Listed on The Practise Ground" width="220" height="64"></a>`;

export default function TumakuruSchoolsPage() {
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
            <span className="text-gray-800 font-medium">Schools in {CITY.name}</span>
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Schools in {CITY.name} <span className="text-brand-orange">by Town</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">
            Schools across {CITY.district}, with each school&apos;s address, email, website and admissions page. Every school here confirmed its own details. No rankings, and no school pays to be listed.
          </p>
          <p className="mt-5 text-sm text-blue-200">
            Towns: {CITY.towns.join(" · ")}
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Listings */}
        <section aria-labelledby="schools-heading">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <h2 id="schools-heading" className="text-2xl font-bold text-brand-navy">
                {n > 0 ? `${n} school${n === 1 ? "" : "s"} listed` : "Schools are being added"}
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                {n > 0
                  ? `In alphabetical order${townsListed.length > 1 ? `, across ${townsListed.length} towns` : ""}. Details as provided by each school.`
                  : "We add each school as soon as it confirms its details. Check back soon."}
              </p>
            </div>
            <a href={getListed} className="text-sm font-bold text-brand-orange hover:underline">
              Is your school missing? Get listed free →
            </a>
          </div>
          {n > 0 && <SchoolTownTabs towns={CITY.towns} schools={CITY.schools} />}
        </section>

        {/* Parent checklist */}
        <section className="bg-white rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Before you apply: 4 checks</h2>
          <ol className="space-y-3 text-gray-700">
            <li><span className="font-bold text-brand-navy">1. Board affiliation.</span> Ask for the school&apos;s affiliation number and check it on the board&apos;s website: CBSE&apos;s school directory (saras.cbse.gov.in) or CISCE (cisce.org) for ICSE schools.</li>
            <li><span className="font-bold text-brand-navy">2. Classes offered.</span> Check how far the school goes. In CBSE records, &ldquo;Secondary&rdquo; means up to Class 10 and &ldquo;Senior Secondary&rdquo; means up to Class 12.</li>
            <li><span className="font-bold text-brand-navy">3. Fees in writing.</span> Ask for the full fee structure, including transport and books, before paying anything.</li>
            <li><span className="font-bold text-brand-navy">4. Dates.</span> Admission dates differ from school to school. Use each school&apos;s own admissions page for the latest information.</li>
          </ol>
        </section>

        {/* Free practice */}
        <section className="bg-brand-navy rounded-2xl p-5 sm:p-7">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Free practice for students in {CITY.name}</h2>
          <p className="text-blue-100 mt-1 mb-5">Weekly quizzes and revision guides for Classes 5–12, aligned to NCERT. Free, no sign-up, works on any phone.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              ["Maths quizzes", "/quiz/maths"],
              ["Science quizzes", "/quiz/science"],
              ["English quizzes", "/quiz/english"],
              ["Board exam revision", "/board-exam-revision"],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl px-4 py-3 text-center transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </section>

        {/* For schools */}
        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-2">For schools in {CITY.district}</h2>
          <p className="text-gray-700 mb-4">
            Listing is free and takes two minutes. To update or remove your listing, write to{" "}
            <a href="mailto:hello@thepractiseground.in" className="text-brand-navy underline">hello@thepractiseground.in</a>.
          </p>
          <a href={getListed} className="inline-flex bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-colors">
            List your school free
          </a>
          <div className="mt-6 grid sm:grid-cols-[240px_1fr] gap-4 items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/badges/listed-on-tpg.svg" alt="Listed on The Practise Ground badge" width={220} height={64} />
            <div>
              <p className="text-sm text-gray-700 mb-2">Listed schools can add this badge to their website (optional). Copy this code:</p>
              <pre className="bg-white border border-orange-200 rounded-lg p-3 text-xs text-gray-700 whitespace-pre-wrap break-all">{BADGE_CODE}</pre>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white rounded-xl p-4">
                <summary className="font-semibold text-brand-navy cursor-pointer">{f.q}</summary>
                <p className="text-gray-700 mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
