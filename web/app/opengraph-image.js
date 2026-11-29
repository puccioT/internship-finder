/**
 * IMAGE D'APERÇU (1200×630) affichée quand le lien est partagé sur LinkedIn, WhatsApp, Slack...
 * Générée par Next.js à partir de ce composant (pas de fichier image à maintenir).
 */
import { ImageResponse } from "next/og";

export const alt = "Internship Finder — real internships, ranked for your profile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: "72px 80px", background: "#0E0912", color: "#FFFBFF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>
          internship<span style={{ color: "#FF9F7A" }}>.</span>finder
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Real internships, ranked for your profile.
          </div>
          <div style={{ fontSize: 32, color: "#DACFE2" }}>
            European tech companies · explainable match score · updated daily
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 120, height: 120, borderRadius: 60, border: "10px solid #FF9F7A", display: "flex",
            alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 800 }}>90</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 28 }}>
            <span style={{ color: "#CDB8FF" }}>Strong match · Strategy & Ops</span>
            <span style={{ color: "#DACFE2" }}>You already have Excel and SQL. To work on: Python.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
