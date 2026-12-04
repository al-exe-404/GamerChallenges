import type { Metadata } from "next";
import "./globals.css";

// Métadonnées par défaut du site (balises <title> et <meta name="description">, utiles au SEO).
// Chaque page pourra les compléter avec son propre generateMetadata.
export const metadata: Metadata = {
  title: {
    default: "GamerChallenges",
    template: "%s · GamerChallenges", // ex. « Classement · GamerChallenges » sur la page du classement
  },
  description:
    "Plateforme communautaire de défis de jeux vidéo : propose un défi, relève-le en vidéo, vote et grimpe au classement.",
};

// Layout racine : il entoure toutes les pages du site.
// LayoutProps<"/"> est un type fourni par Next.js 16 qui décrit les props reçues (ici children).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        {/* L'en-tête et le pied de page viendront ici (issue #6, Laureen) */}
        {children}
      </body>
    </html>
  );
}