"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import styles from "./Connexion.module.css";

export default function ConnexionPage() {

    // Gestion de la navigation
    const router = useRouter();

    // Gestion des états du formulaire
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [generalError, setGeneralError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // Gère la soumission du formulaire de connexion
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        // Empêche les soumissions multiples
        if (isSubmitting) {
            return;
        }

        // Réinitialise les erreurs précédentes
        setGeneralError("");

        // Récupère les données du formulaire
        const formData = new FormData(event.currentTarget);

        const data = {
            email: String(formData.get("email") ?? ""),
            password: String(formData.get("password") ?? ""),
            // has() renvoie true si la case est cochée (une case décochée n'est pas envoyée par le formulaire)
            rememberMe: formData.has("rememberMe"),
        };

        // Désactive le bouton pendant l'envoi
        setIsSubmitting(true);

        try {
            // Envoie les identifiants à l'API de connexion
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            // Traite les erreurs renvoyées par l'API
            if (!response.ok) {

                if (response.status === 401) {
                    setGeneralError(
                        "Email ou mot de passe incorrect."
                    );
                } else if (response.status === 400) {
                    setGeneralError(
                        "Les informations saisies ne sont pas valides."
                    );
                } else if (response.status === 429) {
                    // Trop de tentatives : l'API indique combien de minutes attendre
                    const result = await response.json();
                    setGeneralError(
                        result.error ?? "Trop de tentatives de connexion. Réessaie plus tard."
                    );
                } else {
                    setGeneralError(
                        "Une erreur est survenue. Réessaie plus tard."
                    );
                }

                return;
            }

            // Redirige l'utilisateur après sa connexion
            router.push("/");
            router.refresh();

        } catch {
            // Gère les erreurs de communication avec le serveur
            setGeneralError(
                "Impossible de contacter le serveur."
            );

        } finally {
            // Réactive le bouton après la requête
            setIsSubmitting(false);
        }
    }

    return (
        <section className={styles.container}>

            <h1>Connexion</h1>
            <p>Tes défis et tes votes t&apos;attendent.</p>

            <form
                className={styles.form}
                onSubmit={handleSubmit}
            >

                {/* Affichage accessible des erreurs générales */}
                <div
                    className={styles.errorContainer}
                    aria-live="polite"
                >
                    {generalError && (
                        <p className={styles.error}>
                            {generalError}
                        </p>
                    )}
                </div>

                {/* Adresse email */}
                <div className={styles.formGroup}>
                    <label htmlFor="email">Adresse email</label>

                    <div className={styles.inputWrapper}>
                        <Mail
                            className={styles.inputIcon}
                            aria-hidden="true"
                        />

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="toi@exemple.fr"
                            autoComplete="email"
                            required
                        />
                    </div>
                </div>

                {/* Mot de passe */}
                <div className={styles.formGroup}>
                    <label htmlFor="password">Mot de passe</label>

                    <div className={styles.inputWrapper}>
                        <Lock
                            className={styles.inputIcon}
                            aria-hidden="true"
                        />

                        <input
                            className={styles.passwordInput}
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            autoComplete="current-password"
                            required
                        />

                        {/* Affiche ou masque le mot de passe */}
                        <button
                            type="button"
                            className={styles.passwordToggle}
                            onClick={function () {
                                setShowPassword(function (previous) {
                                    return !previous;
                                });
                            }}
                            aria-label={
                                showPassword
                                    ? "Masquer le mot de passe"
                                    : "Afficher le mot de passe"
                            }
                            aria-controls="password"
                        >
                            {showPassword
                                ? <EyeOff aria-hidden="true" />
                                : <Eye aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                {/* Rester connecté : sinon, la session s'arrête à la fermeture du navigateur */}
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="rememberMe"
                        name="rememberMe"
                        aria-describedby="remember-me-help"
                    />

                    <div>
                        <label htmlFor="rememberMe">
                            Rester connecté
                        </label>

                        <p
                            id="remember-me-help"
                            className={styles.fieldRules}
                        >
                            À éviter sur un ordinateur partagé.
                        </p>
                    </div>
                </div>

                {/* Bouton de soumission */}
                <button
                    className={styles.submitButton}
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Connexion en cours..."
                        : "Se connecter"}
                </button>

            </form>

            {/* Lien vers la page d'inscription */}
            <p className={styles.registerLink}>
                Pas encore de compte ?{" "}
                <Link href="/inscription">
                    Créer un compte
                </Link>
            </p>

        </section>
    );
}