"use client";

import { useRouter } from "next/navigation";

interface RandomQuizButtonProps {
  /** Quiz slugs to pick from; the button goes to /fun/<slug>. */
  slugs: string[];
  className?: string;
}

/** Sends the visitor to a randomly chosen fun quiz. */
export default function RandomQuizButton({ slugs, className = "" }: RandomQuizButtonProps) {
  const router = useRouter();

  const goToRandomQuiz = () => {
    if (slugs.length === 0) return;
    const slug = slugs[Math.floor(Math.random() * slugs.length)];
    router.push(`/fun/${slug}`);
  };

  return (
    <button
      type="button"
      onClick={goToRandomQuiz}
      className={`inline-flex items-center gap-2 bg-brand-orange text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition-opacity ${className}`}
    >
      <span aria-hidden="true">🎲</span> Take a random quiz
    </button>
  );
}
