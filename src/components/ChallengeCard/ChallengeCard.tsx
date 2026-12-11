import Link from "next/link";
import Image from "next/image";
import { Gamepad2, Heart } from "lucide-react";
import styles from "./ChallengeCard.module.css";
import { type Difficulty } from "@/lib/difficulty";
import DifficultyBadge from "@/components/DifficultyBadge/DifficultyBadge";

// Les données nécessaires à l'affichage d'une carte
type ChallengeCardProps = {
    slug: string;
    title: string;
    difficulty: Difficulty;
    game: {
        name: string;
        coverUrl: string | null;
    };
    votes: number;
    // true si la carte est visible dès l'arrivée sur la page, sans scroller ("au-dessus de la ligne de flottaison")
    // Facultatif (?) : vaut false si la page ne le précise pas
    isAboveTheFold?: boolean;
};

export default function ChallengeCard({
    slug,
    title,
    difficulty,
    game,
    votes,
    isAboveTheFold = false,
}: ChallengeCardProps) {
    return (
        <article className={styles.card}>

            <Link
                href={`/defis/${slug}`}
                className={styles.cardLink}
            >

                {/* Image du jeu ou illustration de remplacement */}
                <div className={styles.imageWrapper}>

                    {game.coverUrl ? (
                        <Image
                            src={game.coverUrl}
                            alt=""
                            fill
                            sizes="(max-width: 699px) 100vw, (max-width: 1023px) 50vw, 400px"
                            // eager : image chargée tout de suite (carte visible dès l'arrivée)
                            // lazy : image chargée seulement quand elle approche de l'écran (cartes plus bas)
                            loading={isAboveTheFold ? "eager" : "lazy"}
                            className={styles.coverImage}
                        />
                    ) : (
                        <div className={styles.placeholder}>
                            <Gamepad2 aria-hidden="true" />
                        </div>
                    )}

                    <span className={styles.gameName}>
                        {game.name}
                    </span>

                </div>

                {/* Informations du défi */}
                <div className={styles.content}>

                    <h3>{title}</h3>

                    <div className={styles.details}>

                        {/* Niveau de difficulté */}
                        <DifficultyBadge difficulty={difficulty} />

                        {/* Nombre de votes ("1 vote", "2 votes") */}
                        <span
                            className={styles.votes}
                            aria-label={`${votes} ${votes > 1 ? "votes" : "vote"}`}
                        >
                            <Heart aria-hidden="true" />
                            {votes}
                        </span>

                    </div>

                </div>

            </Link>

        </article>
    );
}