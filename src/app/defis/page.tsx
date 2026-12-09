import Link from "next/link";
import { Plus } from "lucide-react";
import styles from "./Defis.module.css";
import ChallengeCard from "@/components/ChallengeCard/ChallengeCard";
import { listChallenges } from "@/services/challenge.service";

export default async function DefisPage() {

    // Récupère les huit défis les plus populaires
    const result = await listChallenges({
        sort: "popular",
        page: 1,
        limit: 8,
    });

    return (

        <div className={styles.container}>

            {/* Fil d'Ariane */}
            <nav
                className={styles.breadcrumb}
                aria-label="Fil d'Ariane"
            >
                <Link href="/">Accueil</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">Défis</span>
            </nav>

            {/* Présentation de la page */}
            <div className={styles.pageHeader}>

                <div className={styles.heading}>
                    <h1>Tous les défis</h1>

                    <p>
                        Les défis proposés par la communauté,
                        tous jeux confondus.
                    </p>
                </div>

                <Link
                    href="/defis/nouveau"
                    className={styles.createButton}
                >
                    <Plus aria-hidden="true" />
                    Proposer un défi
                </Link>

            </div>

            {/* Liste des défis */}
<section aria-label="Liste des défis">

    {result.challenges.length > 0 ? (
        <div className={styles.challengesGrid}>

            {result.challenges.map(function (challenge) {
                return (
                    <ChallengeCard
                        key={challenge.id}
                        slug={challenge.slug}
                        title={challenge.title}
                        difficulty={challenge.difficulty}
                        game={challenge.game}
                        votes={challenge._count.votes}
                    />
                );
            })}

        </div>
    ) : (
        <p className={styles.emptyState}>
            Aucun défi disponible pour le moment.
        </p>
    )}

</section>

        </div>
    );
}