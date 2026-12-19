import { notFound } from "next/navigation";
import SchoolCityPage, { schoolCityMetadata } from "@/components/SchoolCityPage";
import { BANGALORE_AREAS } from "@/data/school-listings-bangalore";

type Props = { params: Promise<{ area: string }> };

const areaOf = (slug: string) => BANGALORE_AREAS.find((a) => a.slug === `bangalore/${slug}`);

export function generateStaticParams() {
  return BANGALORE_AREAS.map((a) => ({ area: a.slug.replace("bangalore/", "") }));
}

export async function generateMetadata({ params }: Props) {
  const area = areaOf((await params).area);
  if (!area) return {};
  const n = area.name.toLowerCase();
  return schoolCityMetadata(area, [
    `cbse schools in ${n}`, `schools in ${n} bangalore`, `best schools in ${n}`, `${n} school admissions`,
    ...area.towns.filter((t) => t !== area.name).map((t) => `schools in ${t.toLowerCase()}`),
  ]);
}

export default async function BangaloreAreaPage({ params }: Props) {
  const area = areaOf((await params).area);
  if (!area) notFound();
  return <SchoolCityPage city={area} />;
}
