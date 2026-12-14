import Link from "next/link";
import { Gamepad2, Plus } from "lucide-react";
import styles from "./Home.module.css";
import Image from "next/image";
import ChallengeCard from "@/components/ChallengeCard/ChallengeCard";
import { listChallenges } from "@/services/challenge.service";
import RecentChallenge from "@/components/RecentChallenge/RecentChallenge";
import ShootingStar from "@/components/ShootingStar/ShootingStar";

export default async function HomePage() {

    // Récupère les défis populaires et récents en parallèle
    const [popularChallenges, recentChallenges] = await Promise.allSettled([
        listChallenges({
            sort: "popular",
            page: 1,
            limit: 6,
        }),
        listChallenges({
            sort: "recent",
            page: 1,
            limit: 3,
        }),
    ]);

    return (

        <div className={styles.container}>

            {/* Animation décorative */}
            <ShootingStar />

            {/* Bannière principale */}
            <section className={styles.hero}>

                <div className={styles.heroContent}>

                    <p className={styles.heroLabel}>
                        Défis de jeux vidéo
                    </p>

                    <h1>
                        Relève des défis.
                        <br />
                        Prouve-le en vidéo.
                    </h1>

                    <p className={styles.heroDescription}>
                        Propose tes défis, relève ceux de la
                        communauté et grimpe au classement
                        grâce aux votes.
                    </p>

                    {/* Boutons d'action */}
                    <div className={styles.heroActions}>

                        <Link
                            href="/defis"
                            className={styles.primaryButton}
                        >
                            <Gamepad2 aria-hidden="true" />
                            Voir les défis
                        </Link>

                        <Link
                            href="/defis/nouveau"
                            className={styles.secondaryButton}
                        >
                            <Plus aria-hidden="true" />
                            Proposer un défi
                        </Link>

                    </div>

                </div>

                {/* Illustration de la bannière */}
                <div className={styles.heroVisual}>
                    <Image
                        src="/images/hero-gaming.png"
                        alt=""
                        width={1536}
                        height={1024}
                        className={styles.heroImage}
                        sizes="(max-width: 699px) min(calc(100vw - 98px), 450px), min(calc(50vw - 85px), 450px)"
                        preload
                    />
                </div>

            </section>

            {/* Présentation du fonctionnement de la plateforme */}
            <section
                className={styles.steps}
                aria-label="Comment fonctionne GamerChallenges"
            >
                <ol className={styles.stepsList}>

                    <li className={styles.stepCard}>
                        <span className={styles.stepNumber} aria-hidden="true">
                            1
                        </span>

                        <div className={styles.stepContent}>
                            <h2>Propose un défi</h2>
                            <p>
                                Choisis un jeu, décris le défi,
                                fixe les règles.
                            </p>
                        </div>
                    </li>

                    <li className={styles.stepCard}>
                        <span className={styles.stepNumber} aria-hidden="true">
                            2
                        </span>

                        <div className={styles.stepContent}>
                            <h2>Relève-le en vidéo</h2>
                            <p>
                                Envoie le lien YouTube de ta performance.
                            </p>
                        </div>
                    </li>

                    <li className={styles.stepCard}>
                        <span className={styles.stepNumber} aria-hidden="true">
                            3
                        </span>

                        <div className={styles.stepContent}>
                            <h2>Vote et grimpe</h2>
                            <p>
                                La communauté vote pour les meilleures
                                performances.
                            </p>
                        </div>
                    </li>

                </ol>
            </section>

            {/* Section des défis populaires */}
            <section
                className={styles.challengesSection}
                aria-labelledby="popular-title"
            >
                <div className={styles.sectionHeader}>
                    <h2 id="popular-title">Défis populaires</h2>

                    <Link
                        href="/defis?sort=popular"
                        className={styles.sectionLink}
                    >
                        Voir tous les défis →
                    </Link>
                </div>

                {popularChallenges.status === "rejected" ? (
                    <p className={styles.errorState}>
                        Impossible de charger les défis populaires.
                        Réessaie dans quelques instants.
                    </p>
                ) : popularChallenges.value.challenges.length > 0 ? (
                    <div className={styles.challengesGrid}>

                        {popularChallenges.value.challenges.map(function (challenge, index) {
                            return (
                                <ChallengeCard
                                    key={challenge.id}
                                    slug={challenge.slug}
                                    title={challenge.title}
                                    difficulty={challenge.difficulty}
                                    game={challenge.game}
                                    votes={challenge._count.votes}
                                    // index 0, 1, 2 : la première rangée de cartes, visible sans scroller
                                    isAboveTheFold={index < 3}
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

            {/* Section des défis récents */}
            <section
                className={styles.challengesSection}
                aria-labelledby="recent-title"
            >
                <div className={styles.sectionHeader}>
                    <h2 id="recent-title">Défis récents</h2>

                    <Link
                        href="/defis?sort=recent"
                        className={styles.sectionLink}
                    >
                        Voir tous les défis →
                    </Link>
                </div>

                {recentChallenges.status === "rejected" ? (
                    <p className={styles.errorState}>
                        Impossible de charger les défis récents.
                        Réessaie dans quelques instants.
                    </p>
                ) : recentChallenges.value.challenges.length > 0 ? (
                    <div className={styles.recentList}>

                        {recentChallenges.value.challenges.map(function (challenge) {
                            return (
                                <RecentChallenge
                                    key={challenge.id}
                                    slug={challenge.slug}
                                    title={challenge.title}
                                    difficulty={challenge.difficulty}
                                    createdAt={challenge.createdAt}
                                    game={challenge.game}
                                    user={challenge.user}
                                />
                            );
                        })}

                    </div>
                ) : (
                    <p className={styles.emptyState}>
                        Aucun défi récent pour le moment.
                    </p>
                )}
            </section>

        </div>
    );
}