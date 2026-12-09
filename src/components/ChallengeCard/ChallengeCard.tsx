import Link from "next/link";
import Image from "next/image";
import { Gamepad2, Heart, Signal } from "lucide-react";
import styles from "./ChallengeCard.module.css";
import { difficultyLabels, type Difficulty } from "@/lib/difficulty";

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
};

export default function ChallengeCard({
    slug,
    title,
    difficulty,
    game,
    votes,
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
                        <span
                            className={`${styles.difficulty} ${styles[difficulty]}`}
                        >
                            <Signal aria-hidden="true" />
                            {difficultyLabels[difficulty]}
                        </span>

                        {/* Nombre de votes */}
                        <span
                            className={styles.votes}
                            aria-label={`${votes} votes`}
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