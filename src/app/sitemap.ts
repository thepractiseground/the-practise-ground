import type { MetadataRoute } from "next";
import { getAllPosts } from "@/data/blog-posts";
import { funQuizzes } from "@/data/fun-quizzes";
import { TUMAKURU, SHIVAMOGGA, MIN_SCHOOLS_TO_INDEX } from "@/data/school-listings";
import { BANGALORE_AREAS } from "@/data/school-listings-bangalore";

// Root sitemap: static pages + blog posts
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.thepractiseground.in";
  const now = new Date();

  const routes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/colouring-books`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/refund-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/japanese`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // School listing pages join the sitemap only once they list enough schools.
    { url: `${baseUrl}/schools/bangalore`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...[TUMAKURU, SHIVAMOGGA, ...BANGALORE_AREAS]
      .filter((c) => c.schools.length >= MIN_SCHOOLS_TO_INDEX)
      .map((c) => ({ url: `${baseUrl}/schools/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: `${baseUrl}/japanese/hiragana-chart`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/japanese/katakana-chart`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/japanese/hiragana-quiz`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/japanese/katakana-quiz`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/for-parents`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/for-schools`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/summer-challenge`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/donate`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/quiz/cbse`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/quiz/icse`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/quiz/cambridge`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/distance-formula-calculator`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/board-exam-revision`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/board-exam-revision/class-10-maths`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/board-exam-revision/class-10-science`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/board-exam-revision/class-12-maths`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/board-exam-revision/class-12-physics`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/board-exam-revision/class-12-chemistry`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/board-exam-revision/class-12-biology`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/physics-numericals`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/posters-printables`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/fun`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  const posts = getAllPosts();
  for (const post of posts) {
    routes.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.publishDate),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const quiz of funQuizzes) {
    routes.push({
      url: `${baseUrl}/fun/${quiz.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return routes;
}
