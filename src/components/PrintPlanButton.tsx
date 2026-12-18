"use client";
import { track } from "@/lib/progress";

/**
 * Prints only the element with id `targetId` (default "print-plan"). For the duration of the print
 * dialog the body gets the class "printing-plan" and the target gets "print-target"; globals.css
 * hides everything else under those classes.
 */
export default function PrintPlanButton({ label, location, targetId = "print-plan" }: { label: string; location: string; targetId?: string }) {
  const onClick = () => {
    track("print_plan", { location, plan: targetId });
    const target = document.getElementById(targetId);
    target?.classList.add("print-target");
    document.body.classList.add("printing-plan");
    const done = () => {
      document.body.classList.remove("printing-plan");
      target?.classList.remove("print-target");
      window.removeEventListener("afterprint", done);
    };
    window.addEventListener("afterprint", done);
    window.print();
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl shadow transition-colors"
    >
      {label} <span aria-hidden="true">🖨</span>
    </button>
  );
}
