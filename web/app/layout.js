import "./globals.css";
import Script from "next/script";
import Nav from "@/components/Nav";
import FeedbackLink from "@/components/FeedbackLink";

const SITE_URL = "https://internship-finder-black-five.vercel.app";
const UMAMI_ID = "19ad1b2b-1edc-4805-b349-1af6aef62410";

const TITLE = "Internship Finder — your internship search copilot";
const DESCRIPTION = "Real internship and working-student offers from European tech companies, ranked for your profile with an explainable score.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  // Aperçu quand le lien est partagé (LinkedIn, WhatsApp, Slack...) ; l'image vient de app/opengraph-image.js
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, siteName: "Internship Finder", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&display=swap"
        />
      </head>
      <body>
        {/* Statistiques d'usage (Umami) : seulement sur le site en ligne, pas en local */}
        <Script src="https://cloud.umami.is/script.js" data-website-id={UMAMI_ID}
          data-domains="internship-finder-black-five.vercel.app" strategy="afterInteractive" />
        <div className="container">
          <Nav />
          {children}
          <footer className="footer">
            <p>
              Offers are collected every day from companies' public career pages (Greenhouse, Lever, Ashby, Workday…)
              and analysed by AI. Summaries can contain mistakes: always read the full posting and apply on the company's site.
            </p>
            <p>Built by Titouan, a business-school student looking for his own internship. Your profile stays in your browser.</p>
            <p><FeedbackLink from="footer" className="footer-feedback">Something confusing or missing? Tell me in 1 minute →</FeedbackLink></p>
          </footer>
        </div>
      </body>
    </html>
  );
}
