import SchoolCityPage, { schoolCityMetadata } from "@/components/SchoolCityPage";
import { SHIVAMOGGA } from "@/data/school-listings";

export const metadata = schoolCityMetadata(SHIVAMOGGA, [
  "schools in shimoga", "cbse schools in shimoga", "cbse schools in shivamogga", "schools in bhadravathi",
  "schools in sagar", "schools in shikaripura", "shimoga school admissions", "cbse schools in shivamogga district",
]);

export default function ShivamoggaSchoolsPage() {
  return <SchoolCityPage city={SHIVAMOGGA} />;
}
