"use client";
/** Lien vers le formulaire de retours (Tally). "from" dit d'où on a cliqué (menu, pied de page...). */
import { track } from "@/lib/track";

export const FEEDBACK_URL = "https://tally.so/r/OQGerY";

export default function FeedbackLink({ from, className, children = "Feedback" }) {
  return (
    <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className={className}
      onClick={() => track("feedback_clicked", { from })}>
      {children}
    </a>
  );
}
