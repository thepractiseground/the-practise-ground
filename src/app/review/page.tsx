import type { Metadata } from "next";
import ProgressTransfer from "@/components/ProgressTransfer";
import ReviewSession from "@/components/ReviewSession";
import { fitDescription } from "@/lib/meta";

export const metadata: Metadata = {
  title: "My Review Queue: Practise What You Missed",
  description: fitDescription("Questions you got wrong come back here after a gap, so they stick. Saved on this device only."),
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.thepractiseground.in/review" },
};

export default function ReviewPage() {
  return (
    <div className="bg-theme-gradient min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-navy mb-2">My review queue</h1>
        <p className="text-gray-600 mb-8">
          Questions you missed come back here after a gap. This is spaced practice, one of the best-proven ways to remember what you learn.
        </p>
        <ReviewSession />
        <ProgressTransfer />
      </div>
    </div>
  );
}
