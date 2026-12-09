import type { NextConfig } from "next";

// Configuration volontairement minimale : on ajoutera des options seulement quand on en aura besoin
// (par exemple les domaines autorisés pour les images RAWG avec next/image).
const nextConfig: NextConfig = {
  output: "standalone",
// Autorise les images des jeux vidéo provenant de RAWG
const nextConfig: NextConfig = {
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
