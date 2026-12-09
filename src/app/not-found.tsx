import Link from "next/link";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <main className={styles.container}>
      <div className={styles.content}>
        <span className={styles.code}>404</span>

        <h1>Page introuvable</h1>

        <p>
          Oups ! La page que tu recherches n&apos;existe pas ou n&apos;est plus
          disponible.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.primaryButton}>
            Retour à l&apos;accueil
          </Link>

          <Link href="/defis" className={styles.secondaryButton}>
            Voir les défis
          </Link>
        </div>
      </div>
    </main>
  );
}
