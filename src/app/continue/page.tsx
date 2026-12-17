import type { Metadata } from "next";
import ContinueRedirect from "@/components/ContinueRedirect";

export const metadata: Metadata = {
  title: "Continue practising",
  robots: { index: false, follow: false },
};

/** Target of the "Continue practising" home-screen shortcut. */
export default function ContinuePage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center text-gray-600">
      <ContinueRedirect />
    </div>
  );
}
