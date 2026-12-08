import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <p>
                <span className={styles.brand}>GamerChallenges</span>
                {" · © 2026 · projet pédagogique O'clock"}
            </p>

            <nav
                className={styles.navigation}
                aria-label="Navigation du pied de page"
            >
                <Link href="/mentions-legales">
                    Mentions légales
                </Link>

                <Link href="/cgu">
                    CGU
                </Link>

                <Link href="/confidentialite">
                    Confidentialité
                </Link>
            </nav>

            <p>
                Données de jeux :{" "}
                <a href="https://rawg.io/">
                    RAWG
                </a>
            </p>
        </footer>
    );
}