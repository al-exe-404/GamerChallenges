
import Link from "next/link";
import { Plus } from "lucide-react";
import { redirect } from "next/navigation";
import styles from "./Defis.module.css";
import ChallengeCard from "@/components/ChallengeCard/ChallengeCard";
import Pagination from "@/components/Pagination/Pagination";
import { listChallenges } from "@/services/challenge.service";

// Paramètres de recherche présents dans l'URL
type DefisPageProps = {
    searchParams: Promise<{
        sort?: string | string[];
        page?: string | string[];
    }>;
};

export default async function DefisPage({
    searchParams,
}: DefisPageProps) {

    // Récupération des paramètres de l'URL
    const params = await searchParams;

    // Vérification du tri demandé
    const sort = params.sort === "recent"
        ? "recent"
        : "popular";

    // Conversion du numéro de page en nombre
    const requestedPage = typeof params.page === "string"
        ? Number(params.page)
        : 1;

    // Vérification du numéro de page demandé
    const page = Number.isSafeInteger(requestedPage)
        && requestedPage >= 1
        && requestedPage <= 100000
        ? requestedPage
        : 1;

    // Récupération des défis avec gestion des erreurs
    let result = null;

    try {
        result = await listChallenges({
            sort: sort,
            page: page,
            limit: 8,
        });
    } catch (error) {
        console.error("Erreur de récupération des défis :", error);
    }

    // Vérification de la dernière page disponible
    if (result !== null) {
        const lastPage = Math.max(1, result.pagination.totalPages);

        // Redirection si la page demandée n'existe pas
        if (page > lastPage) {
            redirect(`/defis?sort=${sort}&page=${lastPage}`);
        }
    }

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

            {/* Tri des défis */}
            <nav
                className={styles.sortNavigation}
                aria-label="Tri des défis"
            >
                <Link
                    href="/defis?sort=popular"
                    className={`${styles.sortLink} ${
                        sort === "popular" ? styles.sortActive : ""
                    }`}
                    aria-current={sort === "popular" ? "true" : undefined}
                >
                    Populaires
                </Link>

                <Link
                    href="/defis?sort=recent"
                    className={`${styles.sortLink} ${
                        sort === "recent" ? styles.sortActive : ""
                    }`}
                    aria-current={sort === "recent" ? "true" : undefined}
                >
                    Récents
                </Link>
            </nav>

            {/* Liste des défis */}
            <section aria-label="Liste des défis">

                {result === null ? (
                    <p className={styles.errorState}>
                        Impossible de charger les défis.
                        Réessaie dans quelques instants.
                    </p>
                ) : result.challenges.length > 0 ? (
                    <div className={styles.challengesGrid}>

                        {result.challenges.map(function (challenge, index) {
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

            {/* Navigation entre les pages de défis */}
            {result !== null && (
                <Pagination
                    currentPage={page}
                    totalPages={result.pagination.totalPages}
                    sort={sort}
                />
            )}

        </div>
    );
}
