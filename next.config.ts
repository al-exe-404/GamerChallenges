import type { NextConfig } from "next";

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