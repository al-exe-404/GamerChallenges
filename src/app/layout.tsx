import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

// Configuration de la police principale
const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter"
});

// Configuration de la police des titres
const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk"
});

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
        <html lang="fr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
            <body>
                <Header />

                <main>{children}</main>

                
                <Footer />
            </body>
        </html>
    );
}