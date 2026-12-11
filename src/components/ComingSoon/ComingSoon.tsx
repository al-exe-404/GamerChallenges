import Link from "next/link";
import Image from "next/image";
import styles from "./ComingSoon.module.css";

// Page d'attente pour une fonctionnalité pas encore développée
// (évite qu'un lien du menu mène à une page 404)
type ComingSoonProps = {
    title: string;
    description: string;
};

export default function ComingSoon({ title, description }: ComingSoonProps) {
    return (
        <main className={styles.container}>
            <div className={styles.content}>

                {/* Illustration décorative (alt vide : le titre en dessous dit déjà tout) */}
                {/* preload : c'est la plus grande image de la page, on la charge en priorité */}
                <Image
                    src="/images/coming-soon.png"
                    alt=""
                    width={900}
                    height={615}
                    preload
                    className={styles.illustration}
                />

                <p className={styles.label}>Bientôt disponible</p>

                <h1>{title}</h1>

                <p className={styles.description}>{description}</p>

                {/* Liens pour que le visiteur ne reste pas sans issue */}
                <div className={styles.actions}>
                    <Link href="/defis" className={styles.primaryButton}>
                        Voir les défis
                    </Link>

                    <Link href="/" className={styles.secondaryButton}>
                        Retour à l&apos;accueil
                    </Link>
                </div>

            </div>
        </main>
    );
}