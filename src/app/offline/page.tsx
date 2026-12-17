import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "You're offline",
  robots: { index: false, follow: false },
};

/**
 * Shown by the service worker when a page can't load without internet and
 * no saved copy exists. Review and recently opened quizzes still work.
 */
export default function OfflinePage() {
  return (
    <div className="bg-theme-gradient min-h-screen">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-3xl font-bold text-brand-navy mb-3">You&apos;re offline</h1>
        <p className="text-gray-600 mb-8">
          This page needs internet. Your review questions are saved on this device, so you can still practise them now.
          The last few quizzes you opened also work without internet.
        </p>
        {/* Plain link: a full page load is served from the saved copy offline. */}
        <a
          href="/review"
          className="inline-block rounded-full bg-brand-navy px-6 py-3 font-semibold text-white"
        >
          Practise my review questions
        </a>
      </div>
    </div>
  );
}
