import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./design.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import AppBadge from "@/components/AppBadge";
import OfflineSaver from "@/components/OfflineSaver";
import FloatingPromoBar from "@/components/FloatingPromoBar";
import WhatsNew from "@/components/WhatsNew";
import { fitDescription } from "@/lib/meta";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-space",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thepractiseground.in"),
  title: {
    default: "The Practise Ground - Free English, Maths & Science Quizzes for Grades 5-12",
    template: "%s | The Practise Ground",
  },
  description: fitDescription(
    "Free English, Maths & Science quizzes for Grades 5-12. Practice grammar, vocabulary, algebra, geometry, physics, chemistry, biology and more. No sign-up required!"
  ),
  keywords: [
    "English quiz", "grammar practice", "English questions for class 5",
    "English questions for class 6", "English questions for class 7",
    "English questions for class 8", "English questions for class 9",
    "English questions for class 10", "CBSE English practice",
    "free English quiz for students", "English grammar quiz online",
    "vocabulary test for kids", "English practice for Indian students",
    "free language test online", "CEFR level test",
    "free spanish grammar test", "free french grammar test",
    "free german grammar test", "free english grammar test",
    "A1 language test", "B1 language test", "C1 language test",
    "learn spanish online free", "learn french online free",
    "learn german online free", "ESL grammar practice",
    "DELE prep quiz", "DELF prep quiz", "Goethe-Zertifikat practice",
    "maths quiz for class 8", "science quiz for class 9",
  ],
  openGraph: {
    title: "The Practise Ground - Free English, Maths & Science Quizzes for Grades 5-12",
    description: fitDescription("39,000+ free quiz questions across English, Maths & Science. Practice grammar, algebra, physics, chemistry & more. No sign-up required!"),
    url: "https://www.thepractiseground.in",
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Practise Ground - Free English, Maths & Science Quizzes",
    description: fitDescription("39,000+ free quiz questions for Grades 5-12. No sign-up required!"),
  },
  robots: { index: true, follow: true, "max-image-preview": "large" as const },
  alternates: { canonical: "https://www.thepractiseground.in" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "The Practise Ground",
              url: "https://www.thepractiseground.in",
              description: "Free English, Maths & Science practice quizzes for students in Grades 5-12",
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <GoogleAnalytics />
        <AppBadge />
        <OfflineSaver />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingPromoBar />
        <WhatsNew />
      </body>
    </html>
  );
}
