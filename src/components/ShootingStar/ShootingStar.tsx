"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import styles from "./ShootingStar.module.css";

// Caractéristiques d'une étoile filante
type Star = {
    startX: number;
    distanceX: number;
    distanceY: number;
    angle: number;
    duration: number;
    tailLength: number;
};

// Génère un nombre aléatoire entre deux valeurs
function randomBetween(min: number, max: number) {
    return Math.random() * (max - min) + min;
}

export default function ShootingStar() {
    const [star, setStar] = useState<Star | null>(null);

    useEffect(function () {

        // Respecte les préférences d'accessibilité
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let spawnTimer: ReturnType<typeof setTimeout>;
        let removeTimer: ReturnType<typeof setTimeout>;

        // Programme la prochaine apparition
        function scheduleStar() {
            spawnTimer = setTimeout(
                createStar,
                randomBetween(45000, 120000)
            );
        }

        // Génère une nouvelle étoile filante
        function createStar() {
            const direction = Math.random() < 0.5 ? -1 : 1;

            const distanceX =
                window.innerWidth * randomBetween(0.3, 0.7) * direction;

            const distanceY =
                window.innerHeight * randomBetween(0.5, 1.1);

            const duration = randomBetween(1200, 2000);

            setStar({
                startX: randomBetween(20, 80),
                distanceX: distanceX,
                distanceY: distanceY,
                angle: Math.atan2(distanceY, distanceX),
                duration: duration,
                tailLength: randomBetween(75, 140),
            });

            // Supprime l'étoile à la fin de son animation
            removeTimer = setTimeout(function () {
                setStar(null);
                scheduleStar();
            }, duration);
        }

        // Adapte l'animation aux préférences de l'utilisateur
        function updateMotionPreference() {
            clearTimeout(spawnTimer);
            clearTimeout(removeTimer);
            setStar(null);

            if (!reducedMotion.matches) {
                scheduleStar();
            }
        }

        if (!reducedMotion.matches) {
            scheduleStar();
        }

        reducedMotion.addEventListener(
            "change",
            updateMotionPreference
        );

        // Nettoyage lorsque l'utilisateur quitte la page
        return function () {
            clearTimeout(spawnTimer);
            clearTimeout(removeTimer);

            reducedMotion.removeEventListener(
                "change",
                updateMotionPreference
            );
        };
    }, []);

    // Aucune étoile à afficher
    if (!star) {
        return null;
    }

    return (
        <div
            className={styles.sky}
            aria-hidden="true"
        >
            <div
                className={styles.star}
                style={{
                    "--start-x": `${star.startX}%`,
                    "--distance-x": `${star.distanceX}px`,
                    "--distance-y": `${star.distanceY}px`,
                    "--angle": `${star.angle}rad`,
                    "--duration": `${star.duration}ms`,
                    "--tail-length": `${star.tailLength}px`,
                } as CSSProperties}
            />
        </div>
    );
}