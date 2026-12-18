import SchoolCityPage, { schoolCityMetadata } from "@/components/SchoolCityPage";
import { TUMAKURU } from "@/data/school-listings";

export const metadata = schoolCityMetadata(TUMAKURU, [
  "schools in tumkur", "cbse schools in tumkur", "schools in tiptur",
  "schools in sira", "schools in gubbi", "tumkur school admissions", "cbse schools in tumakuru district",
]);

export default function TumakuruSchoolsPage() {
  return <SchoolCityPage city={TUMAKURU} />;
}
