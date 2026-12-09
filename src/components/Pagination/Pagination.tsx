import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./Pagination.module.css";

// Informations nécessaires à la pagination
type PaginationProps = {
    currentPage: number;
    totalPages: number;
    sort: "popular" | "recent";
};

export default function Pagination({
    currentPage,
    totalPages,
    sort,
}: PaginationProps) {

    // Pas de pagination si une seule page est disponible
    if (totalPages <= 1) {
        return null;
    }

    // Construction de l'URL en conservant le tri
    function getPageUrl(page: number) {
        return `/defis?sort=${sort}&page=${page}`;
    }

    // Numéros de pages à afficher
    const pages: (number | string)[] = [];

    // Dernier numéro ajouté au tableau
    let previousPage = 0;

    // Parcours des pages disponibles
    for (let page = 1; page <= totalPages; page++) {

        // Affichage des pages importantes
        const shouldDisplay =
            totalPages <= 5 ||
            page === 1 ||
            page === totalPages ||
            Math.abs(page - currentPage) <= 1 ||
            (currentPage <= 3 && page <= 3) ||
            (currentPage >= totalPages - 2 && page >= totalPages - 2);

        if (shouldDisplay) {

            // Ajout de points de suspension si des pages sont masquées
            if (previousPage !== 0 && page - previousPage > 1) {
                pages.push("...");
            }

            pages.push(page);
            previousPage = page;
        }
    }

    return (
        <nav
            className={styles.pagination}
            aria-label="Pagination des défis"
        >

            {/* Page précédente */}
            {currentPage > 1 ? (
                <Link
                    href={getPageUrl(currentPage - 1)}
                    className={styles.pageLink}
                    aria-label="Page précédente"
                >
                    <ArrowLeft aria-hidden="true" />
                </Link>
            ) : (
                <span
                    className={`${styles.pageLink} ${styles.disabled}`}
                    aria-hidden="true"
                >
                    <ArrowLeft />
                </span>
            )}

            {/* Numéros des pages */}
            {/* Numéros des pages et points de suspension */}
            {pages.map(function (page, index) {

                // Affichage des points de suspension
                if (typeof page === "string") {
                    return (
                        <span
                            key={`ellipsis-${index}`}
                            className={styles.ellipsis}
                            aria-hidden="true"
                        >
                            …
                        </span>
                    );
                }

                // Affichage d'un lien vers une page
                return (
                    <Link
                        key={page}
                        href={getPageUrl(page)}
                        className={`${styles.pageLink} ${page === currentPage ? styles.active : ""
                            }`}
                        aria-label={`Page ${page}`}
                        aria-current={
                            page === currentPage ? "page" : undefined
                        }
                    >
                        {page}
                    </Link>
                );
            })}

            {/* Page suivante */}
            {currentPage < totalPages ? (
                <Link
                    href={getPageUrl(currentPage + 1)}
                    className={styles.pageLink}
                    aria-label="Page suivante"
                >
                    <ArrowRight aria-hidden="true" />
                </Link>
            ) : (
                <span
                    className={`${styles.pageLink} ${styles.disabled}`}
                    aria-hidden="true"
                >
                    <ArrowRight />
                </span>
            )}

        </nav>
    );
}