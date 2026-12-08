"use client";

import ClassroomShare from "./ClassroomShare";

interface WhatsAppShareGradeProps {
  grade: number;
  subject: string;
  totalQuestions: number;
  totalWeeks: number;
  url: string;
}

export default function WhatsAppShareGrade({ grade, subject, totalQuestions, totalWeeks, url }: WhatsAppShareGradeProps) {
  const handleShare = () => {
    const text = `Hey! Check out these free Grade ${grade} ${subject} quizzes on The Practise Ground.\n\n${totalWeeks} weekly quizzes with ${totalQuestions.toLocaleString()}+ questions — no sign-up needed!\n\n`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text + url + (url.includes("?") ? "&" : "?") + "utm_source=whatsapp&utm_medium=social&utm_campaign=grade_share")}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
    <button
      onClick={handleShare}
      className="w-full max-w-xs sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border-2 border-white/40 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors text-sm"
      aria-label={`Share Grade ${grade} ${subject} quizzes on WhatsApp`}
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-[#7ee2a8]" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.216l-.252-.149-3.054.801.801-3.054-.149-.252A8 8 0 1112 20z" />
      </svg>
      Share on WhatsApp
    </button>
    <ClassroomShare
      url={url}
      title={`Grade ${grade} ${subject} quizzes`}
      body={`${totalWeeks} weekly quizzes with ${totalQuestions.toLocaleString("en-IN")} questions. Free, instant results, no sign-up.`}
      location="grade_hub"
      variant="onDark"
      className="w-full max-w-xs sm:w-auto border-2 border-white/40"
    />
    </div>
  );
}
