"use client";

import { useState } from "react";
import Link from "next/link";
import LogoutButton from "./LogoutButton";
import styles from "./Header.module.css";
import { Gamepad2, Trophy, Menu, X } from "lucide-react";

// Définition des props reçues du composant serveur
type HeaderClientProps = {
    isAuthenticated: boolean;
};

export default function HeaderClient({
    isAuthenticated,
}: HeaderClientProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Ouvre ou ferme le menu burger
    function toggleMenu() {
        setIsMenuOpen(function (previous) {
            return !previous;
        });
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
                <span className={styles.logoIcon}>
                    <Gamepad2 aria-hidden="true" />
                </span>
                <span>GamerChallenges</span>
            </Link>

            <button
                type="button"
                className={styles.menuButton}
                onClick={toggleMenu}
                aria-label={
                    isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"
                }
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
            >
                {isMenuOpen ? (
                    <X aria-hidden="true" />
                ) : (
                    <Menu aria-hidden="true" />
                )}
            </button>

            <nav
                id="main-navigation"
                className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ""
                    }`}
                aria-label="Navigation principale"
            >
                <Link href="/defis" onClick={closeMenu}>
                    <Gamepad2 aria-hidden="true" />
                    Défis
                </Link>

                <Link href="/classement" onClick={closeMenu}>
                    <Trophy aria-hidden="true" />
                    Classement
                </Link>

                {/* Navigation selon l'état de connexion */}
                {isAuthenticated ? (
                    <>
                        <Link
                            href="/mon-compte"
                            className={styles.login}
                            onClick={closeMenu}
                        >
                            Mon compte
                        </Link>

                        <LogoutButton onLogout={closeMenu} />
                    </>
                ) : (
                    <>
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
                    </>
                )}
            </nav>
        </header>
    );
}