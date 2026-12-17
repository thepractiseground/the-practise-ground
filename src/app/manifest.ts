import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Practise Ground",
    short_name: "Practise Ground",
    description: "Free practice quizzes for Grades 5–12 and languages. Progress stays on your device.",
    start_url: "/?source=homescreen",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0B1F3F",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // Long-press menu on the home-screen icon (Android, desktop Chrome/Edge).
    shortcuts: [
      {
        name: "Review my mistakes",
        short_name: "Review",
        description: "Practise the questions you missed",
        url: "/review?source=shortcut",
        icons: [{ src: "/icons/shortcut-review.png", sizes: "96x96", type: "image/png" }],
      },
      {
        name: "Continue practising",
        short_name: "Continue",
        description: "Go back to the quizzes you were doing",
        url: "/continue?source=shortcut",
        icons: [{ src: "/icons/shortcut-continue.png", sizes: "96x96", type: "image/png" }],
      },
    ],
  };
}
