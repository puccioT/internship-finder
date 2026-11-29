/**
 * SUIVI D'USAGE (Umami) — compte les actions clés, sans cookie ni donnée personnelle.
 * Le script Umami n'est chargé que sur le site en ligne : en local, track() ne fait rien.
 *
 * Événements suivis (l'entonnoir de l'étude de cas) :
 *   onboarding_completed -> offer_opened -> offer_tracked / linkedin_message / apply_clicked
 */
export function track(event, data) {
  try {
    if (typeof window !== "undefined" && window.umami) window.umami.track(event, data);
  } catch {
    // Le suivi ne doit jamais casser l'app
  }
}

/** "87" -> "75-100" : on envoie une tranche de score, pas le détail du profil. */
export const scoreBand = (s) => (s >= 75 ? "75-100" : s >= 50 ? "50-74" : "0-49");
