import type { NextConfig } from "next";

// Configuration volontairement minimale : on ajoutera des options seulement quand on en aura besoin
// (par exemple les domaines autorisés pour les images RAWG avec next/image).

const nextConfig: NextConfig = {
  // Génère une version autonome de l'application Next.js,
  // qui inclut les fichiers nécessaires à son exécution en production
  // sans avoir besoin de l'environnement complet de développement.
  output: "standalone",

  // Autorise les images des jeux vidéo provenant de RAWG
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.rawg.io",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
