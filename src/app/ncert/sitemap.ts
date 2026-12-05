import type { MetadataRoute } from "next";
import { NCERT_SUBJECTS, getPublishedChapters, chapterPath } from "@/lib/ncert-class9";

// Class 9 NCERT chapter pages: /ncert/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.thepractiseground.in";
  const now = new Date();
  const routes: MetadataRoute.Sitemap = [
    { url: `${base}/ncert/class-9`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
  for (const s of NCERT_SUBJECTS) {
    const chapters = getPublishedChapters(s);
    if (chapters.length === 0) continue;
    routes.push({ url: `${base}/ncert/class-9/${s}`, lastModified: now, changeFrequency: "weekly", priority: 0.9 });
    for (const c of chapters) {
      routes.push({ url: `${base}${chapterPath(s, c.week)}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 });
    }
  }
  return routes;
}
