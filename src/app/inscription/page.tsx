"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import styles from "./Inscription.module.css";

// Structure d'une erreur associée à un champ
type FieldError = {
    field: string;
    message: string;
};

// Structure d'une réponse d'erreur de l'API
type RegisterErrorResponse = {
    error: string;
    details?: FieldError[];
};

export default function InscriptionPage() {

    // Gestion de la navigation
    const router = useRouter();

    // Gestion des états du formulaire
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [fieldErrors, setFieldErrors] = useState<
        Record<string, string[]>
    >({});

    const [generalError, setGeneralError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Gère la soumission du formulaire d'inscription
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        // Empêche les soumissions multiples
        if (isSubmitting) {
            return;
        }

        // Réinitialise les erreurs précédentes
        setFieldErrors({});
        setGeneralError("");

        // Récupère les données du formulaire
        const formData = new FormData(event.currentTarget);

        const data = {
            pseudo: String(formData.get("pseudo") ?? ""),
            email: String(formData.get("email") ?? ""),
            password: String(formData.get("password") ?? ""),
            confirmPassword: String(
                formData.get("confirmPassword") ?? ""
            ),
            termsAccepted: formData.has("termsAccepted"),
            privacyAccepted: formData.has("privacyAccepted"),
        };

        // Désactive le bouton pendant l'envoi
        setIsSubmitting(true);

        try {
            // Envoie les données à l'API d'inscription
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            // Traite les erreurs renvoyées par l'API
            if (!response.ok) {
                const result: RegisterErrorResponse =
                    await response.json();

                // Évite de répéter les erreurs détaillées
                if (result.details?.length) {
                    setGeneralError(
                        "Certaines informations sont incorrectes."
                    );
                } else {
                    setGeneralError(result.error);
                }

                // Regroupe les erreurs par champ
                if (result.details) {
                    const errors: Record<string, string[]> = {};

                    for (const detail of result.details) {
                        if (!errors[detail.field]) {
                            errors[detail.field] = [];
                        }

                        errors[detail.field].push(detail.message);
                    }

                    setFieldErrors(errors);
                }

                return;
            }

            // Redirige l'utilisateur après son inscription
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

            <h1>Créer un compte</h1>
            <p>Rejoins la communauté GamerChallenges.</p>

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
                        <p className={styles.generalError}>
                            {generalError}
                        </p>
                    )}
                </div>

                {/* Pseudo */}
                <div className={styles.formGroup}>
                    <label htmlFor="pseudo">Pseudo</label>

                    <div className={styles.inputWrapper}>
                        <User
                            className={styles.inputIcon}
                            aria-hidden="true"
                        />

                        <input
                            type="text"
                            id="pseudo"
                            name="pseudo"
                            placeholder="Ton pseudo"
                            autoComplete="username"
                            aria-invalid={!!fieldErrors.pseudo?.length}
                            aria-describedby={
                                fieldErrors.pseudo?.length
                                    ? "pseudo-rules pseudo-errors"
                                    : "pseudo-rules"
                            }
                            required
                        />
                    </div>

                    <p
                        id="pseudo-rules"
                        className={styles.fieldRules}
                    >
                        3 à 30 caractères : lettres non accentuées,
                        chiffres, tirets et underscores.
                        Visible par tous.
                    </p>

                    {!!fieldErrors.pseudo?.length && (
                        <div id="pseudo-errors">
                            {fieldErrors.pseudo.map(function (message, index) {
                                return (
                                    <p
                                        key={index}
                                        className={styles.error}
                                    >
                                        {message}
                                    </p>
                                );
                            })}
                        </div>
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
                            aria-invalid={!!fieldErrors.email?.length}
                            aria-describedby={
                                fieldErrors.email?.length
                                    ? "email-rules email-errors"
                                    : "email-rules"
                            }
                            required
                        />
                    </div>

                    <p
                        id="email-rules"
                        className={styles.fieldRules}
                    >
                        Adresse email valide.
                    </p>

                    {!!fieldErrors.email?.length && (
                        <div id="email-errors">
                            {fieldErrors.email.map(function (message, index) {
                                return (
                                    <p
                                        key={index}
                                        className={styles.error}
                                    >
                                        {message}
                                    </p>
                                );
                            })}
                        </div>
                    )}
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
                            autoComplete="new-password"
                            aria-invalid={!!fieldErrors.password?.length}
                            aria-describedby={
                                fieldErrors.password?.length
                                    ? "password-rules password-errors"
                                    : "password-rules"
                            }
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

                    <p
                        id="password-rules"
                        className={styles.fieldRules}
                    >
                        12 à 128 caractères, une majuscule,
                        une minuscule, un chiffre et un caractère spécial.
                    </p>

                    {!!fieldErrors.password?.length && (
                        <div id="password-errors">
                            {fieldErrors.password.map(function (message, index) {
                                return (
                                    <p
                                        key={index}
                                        className={styles.error}
                                    >
                                        {message}
                                    </p>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Confirmation du mot de passe */}
                <div className={styles.formGroup}>
                    <label htmlFor="confirmPassword">
                        Confirmer le mot de passe
                    </label>

                    <div className={styles.inputWrapper}>
                        <Lock
                            className={styles.inputIcon}
                            aria-hidden="true"
                        />

                        <input
                            className={styles.passwordInput}
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            id="confirmPassword"
                            name="confirmPassword"
                            autoComplete="new-password"
                            aria-invalid={
                                !!fieldErrors.confirmPassword?.length
                            }
                            aria-describedby={
                                fieldErrors.confirmPassword?.length
                                    ? "confirm-password-errors"
                                    : undefined
                            }
                            required
                        />

                        {/* Affiche ou masque la confirmation */}
                        <button
                            type="button"
                            className={styles.passwordToggle}
                            onClick={function () {
                                setShowConfirmPassword(function (previous) {
                                    return !previous;
                                });
                            }}
                            aria-label={
                                showConfirmPassword
                                    ? "Masquer la confirmation du mot de passe"
                                    : "Afficher la confirmation du mot de passe"
                            }
                            aria-controls="confirmPassword"
                        >
                            {showConfirmPassword
                                ? <EyeOff aria-hidden="true" />
                                : <Eye aria-hidden="true" />}
                        </button>
                    </div>

                    {!!fieldErrors.confirmPassword?.length && (
                        <div id="confirm-password-errors">
                            {fieldErrors.confirmPassword.map(
                                function (message, index) {
                                    return (
                                        <p
                                            key={index}
                                            className={styles.error}
                                        >
                                            {message}
                                        </p>
                                    );
                                }
                            )}
                        </div>
                    )}
                </div>

                {/* Acceptation des conditions générales */}
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="termsAccepted"
                        name="termsAccepted"
                        aria-label="J'accepte les conditions générales d'utilisation"
                        aria-invalid={
                            !!fieldErrors.termsAccepted?.length
                        }
                        aria-describedby={
                            fieldErrors.termsAccepted?.length
                                ? "terms-errors"
                                : undefined
                        }
                        required
                    />

                    <div>
                        <label htmlFor="termsAccepted">
                            J&apos;accepte les
                        </label>{" "}

                        <Link href="/cgu">
                            conditions générales d&apos;utilisation
                        </Link>.

                        {!!fieldErrors.termsAccepted?.length && (
                            <div id="terms-errors">
                                {fieldErrors.termsAccepted.map(
                                    function (message, index) {
                                        return (
                                            <p
                                                key={index}
                                                className={styles.error}
                                            >
                                                {message}
                                            </p>
                                        );
                                    }
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Acceptation de la politique de confidentialité */}
                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        id="privacyAccepted"
                        name="privacyAccepted"
                        aria-label="J'accepte la politique de confidentialité"
                        aria-invalid={
                            !!fieldErrors.privacyAccepted?.length
                        }
                        aria-describedby={
                            fieldErrors.privacyAccepted?.length
                                ? "privacy-errors"
                                : undefined
                        }
                        required
                    />

                    <div>
                        <label htmlFor="privacyAccepted">
                            J&apos;accepte la
                        </label>{" "}

                        <Link href="/confidentialite">
                            politique de confidentialité
                        </Link>.

                        {!!fieldErrors.privacyAccepted?.length && (
                            <div id="privacy-errors">
                                {fieldErrors.privacyAccepted.map(
                                    function (message, index) {
                                        return (
                                            <p
                                                key={index}
                                                className={styles.error}
                                            >
                                                {message}
                                            </p>
                                        );
                                    }
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Bouton de soumission */}
                <button
                    className={styles.submitButton}
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Inscription en cours..."
                        : "Créer mon compte"}
                </button>

            </form>

            {/* Lien vers la page de connexion */}
            <p className={styles.loginLink}>
                Déjà un compte ?{" "}
                <Link href="/connexion">
                    Se connecter
                </Link>
            </p>

        </section>
    );
}