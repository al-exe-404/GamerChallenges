import Link from "next/link";
import Image from "next/image";
import { Gamepad2 } from "lucide-react";
import { type Difficulty } from "@/lib/difficulty";
import DifficultyBadge from "@/components/DifficultyBadge/DifficultyBadge";
import styles from "./RecentChallenge.module.css";

// Données nécessaires à l'affichage d'un défi récent
type RecentChallengeProps = {
    slug: string;
    title: string;
    difficulty: Difficulty;
    createdAt: Date;
    game: {
        name: string;
        coverUrl: string | null;
    };
    user: {
        pseudo: string;
    } | null;
};

export default function RecentChallenge({
    slug,
    title,
    difficulty,
    createdAt,
    game,
    user,
}: RecentChallengeProps) {

    // Formate la date pour un affichage français
    const formattedDate = new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Europe/Paris",
    }).format(createdAt);

    return (
        <article className={styles.card}>
            <Link
                href={`/defis/${slug}`}
                className={styles.cardLink}
            >
                {/* Miniature du jeu */}
                <div className={styles.imageWrapper}>
                    {game.coverUrl ? (
                        <Image
                            src={game.coverUrl}
                            alt=""
                            fill
                            sizes="80px"
                            className={styles.coverImage}
                        />
                    ) : (
                        <div className={styles.placeholder}>
                            <Gamepad2 aria-hidden="true" />
                        </div>
                    )}
                </div>

                {/* Informations principales */}
                <div className={styles.content}>
                    <h3>{title}</h3>

                    <p>
                        {game.name} · par{" "}
                        {user?.pseudo ?? "Compte supprimé"}
                    </p>
                </div>

                {/* Difficulté et date de publication */}
                <div className={styles.metadata}>
                    <DifficultyBadge difficulty={difficulty} />

                    <time dateTime={createdAt.toISOString()}>
                        {formattedDate}
                    </time>
                </div>
            </Link>
        </article>
    );
}