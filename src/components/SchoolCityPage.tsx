/* Shared page for /schools/<city>. Each city route passes its data and search keywords. */
import Link from "next/link";
import type { Metadata } from "next";
import SchoolTownTabs from "@/components/SchoolTownTabs";
import { type SchoolCity, LISTING_FORM_URL, MIN_SCHOOLS_TO_INDEX } from "@/data/school-listings";
import { fitDescription } from "@/lib/meta";

const BASE = "https://www.thepractiseground.in";
const pageUrl = (city: SchoolCity) => `${BASE}/schools/${city.slug}`;
const placeOf = (city: SchoolCity) => city.placeNoun ?? "town";
const fullNameOf = (city: SchoolCity) => city.fullName ?? (city.parent ? `${city.name}, ${city.parent.name}` : city.name);
const pageTitle = (city: SchoolCity) =>
  city.title ??
  (city.parent
    ? `Schools in ${fullNameOf(city)}: CBSE Schools by ${placeOf(city) === "town" ? "Town" : "Neighbourhood"}, with Address`
    : `Schools in ${city.name}: CBSE Schools by Town, with Address and Website`);

export function schoolCityMetadata(CITY: SchoolCity, keywords: string[]): Metadata {
  const n = CITY.schools.length;
  const URL = pageUrl(CITY);
  const TITLE = pageTitle(CITY);
  return {
    title: TITLE,
    description: fitDescription(
      CITY.parent
        ? `${n} CBSE schools in and around ${fullNameOf(CITY)}: ${CITY.towns.slice(0, 4).join(", ")}, with address, classes and website. No rankings.`
        : `All ${n} CBSE schools in ${CITY.district}: ${CITY.towns.slice(0, 5).join(", ")} and nearby towns, with address, classes, website and admissions links. No rankings.`
    ),
    keywords: [`schools in ${CITY.name.toLowerCase()}`, ...keywords],
    alternates: { canonical: URL },
    robots: n >= MIN_SCHOOLS_TO_INDEX ? undefined : { index: false, follow: true },
    openGraph: {
      title: TITLE,
      description: fitDescription(CITY.parent ? `${n} CBSE schools in and around ${fullNameOf(CITY)}, by ${placeOf(CITY)}. No rankings.` : `All ${n} CBSE schools in ${CITY.district}, listed by town. No rankings.`),
      url: URL,
      siteName: "The Practise Ground",
      locale: "en_IN",
      type: "website",
    },
  };
}

function pageParts(CITY: SchoolCity) {
  const n = CITY.schools.length;
  const URL = pageUrl(CITY);
  const checkUrl = LISTING_FORM_URL || `mailto:hello@thepractiseground.in?subject=${encodeURIComponent(`Our school on the ${CITY.name} page`)}`;

  const faqs: { q: string; a: string }[] = [
    { q: "Where does this list come from?", a: `Every school starts from its official record in CBSE's school directory (saras.cbse.gov.in): name, address, classes and website, as filed by the school. Schools marked "Verified by the school" have checked their details with us and added their contact email and admissions link.` },
    { q: `Is this every school in ${CITY.name}?`, a: CITY.coverage ?? `It includes every CBSE-affiliated school in ${CITY.district} listed in CBSE's directory in December 2026. ICSE and state-board schools can ask to be added.` },
    { q: "How are schools ordered?", a: "Alphabetically. We do not rank schools, and no school pays to be listed." },
    { q: "How can a school correct or remove its listing?", a: "Use the \"Check your details\" link on your school's card, or write to hello@thepractiseground.in. We update or remove listings the same day." },
    { q: "Who runs this page?", a: "The Practise Ground, a free study website for Classes 5–12 with quizzes and revision guides aligned to NCERT." },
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
                ...(s.verified?.email ? { email: s.verified.email } : {}),
                ...(s.website ? { url: s.website.startsWith("http") ? s.website : `https://${s.website}` } : {}),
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
        ...(CITY.parent
          ? [
              { "@type": "ListItem", position: 2, name: `Schools in ${CITY.parent.name}`, item: `${BASE}/schools/${CITY.parent.slug}` },
              { "@type": "ListItem", position: 3, name: CITY.name, item: URL },
            ]
          : [{ "@type": "ListItem", position: 2, name: `Schools in ${CITY.name}`, item: URL }]),
      ],
    },
  ];

  const BADGE_CODE = `<a href="${URL}"><img src="${BASE}/badges/listed-on-tpg.svg" alt="Listed on The Practise Ground" width="220" height="64"></a>`;
  return { checkUrl, faqs, jsonLd, BADGE_CODE };
}

export default function SchoolCityPage({ city: CITY }: { city: SchoolCity }) {
  const { checkUrl, faqs, jsonLd, BADGE_CODE } = pageParts(CITY);
  const verifiedCount = CITY.schools.filter((s) => s.verified).length;
  const n = CITY.schools.length;
  const townsListed = CITY.towns.filter((t) => CITY.schools.some((s) => s.town === t));
  const place = placeOf(CITY);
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
            {CITY.parent ? (
              <>
                <Link href={`/schools/${CITY.parent.slug}`} className="text-brand-orange hover:underline">Schools in {CITY.parent.name}</Link>
                <span>→</span>
                <span className="text-gray-800 font-medium">{CITY.name}</span>
              </>
            ) : (
              <span className="text-gray-800 font-medium">Schools in {CITY.name}</span>
            )}
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Schools in {fullNameOf(CITY)}{" "}
            <span className="text-brand-orange">by {place === "town" ? "Town" : "Neighbourhood"}</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">
            {CITY.parent
              ? `${n} CBSE schools in and around ${CITY.fullName ?? CITY.name}, by ${place}, with address, classes and website.`
              : `All ${n} CBSE schools across ${CITY.district}, by town, with address, classes and website.`}{" "}
            Schools marked verified have checked their own details. No rankings, and no school pays to be listed.
          </p>
          <p className="mt-5 text-sm text-blue-200">
            {place === "town" ? `Towns: ${CITY.towns.join(" · ")}` : `Neighbourhoods: ${townsListed.join(" · ")}`}
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Listings */}
        <section aria-labelledby="schools-heading">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <h2 id="schools-heading" className="text-2xl font-bold text-brand-navy">
                {n} schools listed{verifiedCount > 0 ? `, ${verifiedCount} verified by the school` : ""}
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                In alphabetical order{townsListed.length > 1 ? `, across ${townsListed.length} ${place}s` : ""}. Source: {CITY.source}.
              </p>
            </div>
            <a href={checkUrl} className="text-sm font-bold text-brand-orange hover:underline">
              Your school? Check your details →
            </a>
          </div>
          <SchoolTownTabs towns={CITY.towns} schools={CITY.schools} checkUrl={checkUrl} placeNoun={place} />
        </section>

        {/* For schools */}
        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-2">For schools in {CITY.parent ? fullNameOf(CITY) : CITY.district}</h2>
          <p className="text-gray-700 mb-4">
            Is your school listed? Check your details and add your contact email and admissions link. It&apos;s free and takes two minutes. To correct or remove a listing, write to{" "}
            <a href="mailto:hello@thepractiseground.in" className="text-brand-navy underline">hello@thepractiseground.in</a>.
          </p>
          <a href={checkUrl} className="inline-flex bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-colors">
            Check your school&apos;s details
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
