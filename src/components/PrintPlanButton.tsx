"use client";
import { track } from "@/lib/progress";

/**
 * Prints only the element with id="print-plan". The body gets the class "printing-plan"
 * for the duration of the print dialog; globals.css hides everything else under that class.
 */
export default function PrintPlanButton({ label, location }: { label: string; location: string }) {
  const onClick = () => {
    track("print_plan", { location });
    document.body.classList.add("printing-plan");
    const done = () => {
      document.body.classList.remove("printing-plan");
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
