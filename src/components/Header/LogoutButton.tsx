"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Header.module.css";

// Fonction reçue pour fermer le menu après déconnexion
type LogoutButtonProps = {
    onLogout: () => void;
};

export default function LogoutButton({
    onLogout,
}: LogoutButtonProps) {
    const router = useRouter();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    // Déconnecte l'utilisateur
    async function handleLogout() {
        // Empêche les clics multiples
        if (isSubmitting) {
            return;
        }

        setError("");
        setIsSubmitting(true);

        try {
            // Appelle la route API de déconnexion
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            // Vérifie que la déconnexion a réussi
            if (!response.ok) {
                setError("Impossible de se déconnecter.");
                return;
            }

            // Ferme le menu burger
            onLogout();

            // Redirige vers l'accueil
            router.push("/");

            // Actualise les composants serveur
            router.refresh();
        } catch {
            setError("Impossible de contacter le serveur.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className={styles.logoutContainer}>
            <button
                type="button"
                className={styles.logout}
                onClick={handleLogout}
                disabled={isSubmitting}
            >
                {isSubmitting
                    ? "Déconnexion en cours..."
                    : "Déconnexion"}
            </button>

            <div aria-live="polite">
                {error && (
                    <p className={styles.logoutError}>
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
}