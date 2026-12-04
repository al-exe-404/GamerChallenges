"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Ouvre ou ferme le menu burger
    function toggleMenu() {
        setIsMenuOpen(!isMenuOpen);
    }

    // Ferme le menu lors de la sélection d'un lien
    function closeMenu() {
        setIsMenuOpen(false);
    }

    return (
        <header className={styles.header}>
            <Link
                href="/"
                className={styles.logo}
                onClick={closeMenu}
            >
                GamerChallenges
            </Link>

            <button
                type="button"
                className={styles.menuButton}
                onClick={toggleMenu}
                aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
            >
                {isMenuOpen ? "✕" : "☰"}
            </button>

            <nav
                id="main-navigation"
                className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ""}`}
                aria-label="Navigation principale"
            >
                <Link href="/defis" onClick={closeMenu}>
                    Défis
                </Link>

                <Link href="/classement" onClick={closeMenu}>
                    Classement
                </Link>

                <Link
                    href="/connexion"
                    className={styles.login}
                    onClick={closeMenu}
                >
                    Connexion
                </Link>

                <Link
                    href="/inscription"
                    className={styles.register}
                    onClick={closeMenu}
                >
                    Inscription
                </Link>
            </nav>
        </header>
    );
}