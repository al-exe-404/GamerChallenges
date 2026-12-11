import { difficultyLabels, type Difficulty } from "@/lib/difficulty";
import styles from "./DifficultyBadge.module.css";

// Données nécessaires à l'affichage de la difficulté
type DifficultyBadgeProps = {
    difficulty: Difficulty;
};

// Nombre de barres actives pour chaque difficulté
const difficultyLevels: Record<Difficulty, number> = {
    easy: 1,
    medium: 2,
    hard: 3,
    extreme: 4,
};

export default function DifficultyBadge({
    difficulty,
}: DifficultyBadgeProps) {

    const level = difficultyLevels[difficulty];

    return (
        <span className={`${styles.difficulty} ${styles[difficulty]}`}>

            {/* Indicateur visuel de difficulté */}
            <span className={styles.bars} aria-hidden="true">
                {[1, 2, 3, 4].map((bar) => (
                    <span
                        key={bar}
                        className={`${styles.bar} ${
                            bar <= level ? styles.active : ""
                        }`}
                    />
                ))}
            </span>

            {difficultyLabels[difficulty]}

        </span>
    );
}