import Link from "next/link";
import type { Metadata } from "next";
import { BANGALORE_AREAS } from "@/data/school-listings-bangalore";
import { LISTING_FORM_URL } from "@/data/school-listings";
import { fitDescription } from "@/lib/meta";

const BASE = "https://www.thepractiseground.in";
const URL = `${BASE}/schools/bangalore`;
const TITLE = "Schools in Bangalore by Area: CBSE Schools in Hoskote, Anekal, Whitefield, Sarjapur Road and Yelahanka";
const total = BANGALORE_AREAS.reduce((n, a) => n + a.schools.length, 0);
const DESC = `${total} CBSE schools in Bangalore and its outskirts: Hoskote, Devanahalli, Doddaballapura, Nelamangala, Anekal, Whitefield, Sarjapur Road and Yelahanka, with address, classes and website. No rankings.`;
const OUTSKIRTS = BANGALORE_AREAS.filter((a) => a.placeNoun === "town");
const CITY_AREAS = BANGALORE_AREAS.filter((a) => a.placeNoun !== "town");
const GROUPS = [
  { heading: "Outskirts towns", areas: OUTSKIRTS },
  { heading: "City areas", areas: CITY_AREAS },
];

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(DESC),
  keywords: [
    "schools in bangalore", "cbse schools in bangalore", "schools in whitefield", "schools in sarjapur road",
    "schools in yelahanka", "schools in hoskote", "schools in devanahalli", "schools in doddaballapura",
    "schools in nelamangala", "schools in anekal", "schools in attibele", "schools in chandapura",
    "bangalore school admissions", "cbse schools near me bangalore",
  ],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: fitDescription(DESC), url: URL, siteName: "The Practise Ground", locale: "en_IN", type: "website" },
};

const faqs = [
  { q: "Which areas of Bangalore are listed?", a: "The outskirts towns of Bengaluru Rural (Hoskote, Devanahalli, Doddaballapura and Nelamangala) and Anekal taluk (Anekal, Attibele, Chandapura and Jigani), and the city areas of Whitefield, Sarjapur Road and Yelahanka. More areas of Bangalore are being added." },
  { q: "Where does this list come from?", a: "Every school starts from its official record in CBSE's school directory (saras.cbse.gov.in): name, address, classes and website, as filed by the school. Schools marked \"Verified by the school\" have checked their details with us." },
  { q: "How are schools ordered?", a: "Alphabetically. We do not rank schools, and no school pays to be listed." },
  { q: "How can a school correct or remove its listing?", a: "Use the \"Check your details\" link on your school's card, or write to hello@thepractiseground.in. We update or remove listings the same day." },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Schools in Bangalore by area",
    url: URL,
    description: fitDescription(DESC),
    hasPart: BANGALORE_AREAS.map((a) => ({ "@type": "WebPage", name: `Schools in ${a.fullName ?? `${a.name}, Bangalore`}`, url: `${BASE}/schools/${a.slug}` })),
  },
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
      { "@type": "ListItem", position: 2, name: "Schools in Bangalore", item: URL },
    ],
  },
];

export default function BangaloreSchoolsPage() {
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
            <span className="text-gray-800 font-medium">Schools in Bangalore</span>
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Schools in Bangalore <span className="text-brand-orange">by Area</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">
            {total} CBSE schools so far, in the outskirts towns and {CITY_AREAS.length} city areas of Bangalore. Pick an area to see its schools by town or neighbourhood, with address, classes and website. No rankings, and no school pays to be listed.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        <section aria-labelledby="areas-heading">
          <h2 id="areas-heading" className="text-2xl font-bold text-brand-navy mb-4">Choose an area</h2>
          {GROUPS.map((g) => (
            <div key={g.heading} className="mb-8 last:mb-0">
              <h3 className="text-lg font-bold text-brand-navy mb-3">{g.heading}</h3>
              <ul className="grid md:grid-cols-3 gap-4">
                {g.areas.map((a) => {
                  const places = a.towns.filter((t) => a.schools.some((s) => s.town === t));
                  return (
                    <li key={a.slug}>
                      <Link
                        href={`/schools/${a.slug}`}
                        className="block h-full bg-white hover:bg-orange-50 border border-gray-200 rounded-2xl p-5 transition-colors"
                      >
                        <p className="text-xl font-bold text-brand-navy">{a.name}</p>
                        <p className="text-sm font-semibold text-brand-orange mt-1">{a.schools.length} CBSE schools</p>
                        <p className="text-sm text-gray-700 mt-3">{places.join(" · ")}</p>
                        <p className="text-sm font-bold text-brand-orange mt-4">See schools →</p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <p className="text-sm text-gray-600 mt-4">
            More areas of Bangalore are being added. Source: CBSE school directory (SARAS), December 2026.
          </p>
        </section>

        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-2">For schools in Bangalore</h2>
          <p className="text-gray-700 mb-4">
            Is your school listed? Check your details and add your contact email and admissions link. It&apos;s free and takes two minutes. To correct or remove a listing, write to{" "}
            <a href="mailto:hello@thepractiseground.in" className="text-brand-navy underline">hello@thepractiseground.in</a>.
          </p>
          <a href={LISTING_FORM_URL} className="inline-flex bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-colors">
            Check your school&apos;s details
          </a>
        </section>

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
