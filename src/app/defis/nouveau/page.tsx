"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, Check, Gamepad2, Heart } from "lucide-react";
import DifficultyBadge from "@/components/DifficultyBadge/DifficultyBadge";
import { type Difficulty } from "@/lib/difficulty";
import styles from "./NouveauDefi.module.css";

// Les quatre niveaux de difficulté disponibles
const difficulties: Difficulty[] = [
    "easy",
    "medium",
    "hard",
    "extreme",
];

// Informations d'un jeu retourné par notre API
type Game = {
    rawgId: number;
    name: string;
    coverUrl: string | null;
};

// Informations d'un jeu renvoyé par la recherche RAWG
// (pas encore dans notre base : identifié par son rawgId)
type FieldError = {
    field: string;
    message: string;
};

export default function NouveauDefi() {

    const router = useRouter();

    // États des champs du formulaire
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [rules, setRules] = useState("");
    const [difficulty, setDifficulty] = useState<Difficulty>("medium");

    // États de la recherche de jeux
    const [search, setSearch] = useState("");
    const [games, setGames] = useState<Game[]>([]);
    const [selectedGame, setSelectedGame] = useState<Game | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState("");
    const [hasSearched, setHasSearched] = useState(false);

    // États de la publication du défi
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [generalError, setGeneralError] = useState("");
    const [existingSlug, setExistingSlug] = useState<string | null>(null);

    // Recherche automatique des jeux pendant la saisie
    useEffect(() => {

        const query = search.trim();

        // Pas de recherche si un jeu est déjà sélectionné
        // ou si la saisie contient moins de deux caractères
        if (selectedGame || query.length < 2) {
            return;
        }

        // Permet d'annuler une ancienne requête
        const controller = new AbortController();

        // Attend 300 ms après la dernière frappe
        const timeout = setTimeout(async () => {

            setIsSearching(true);
            setSearchError("");

            try {
                const response = await fetch(
                    `/api/games/search?q=${encodeURIComponent(query)}`,
                    {
                        signal: controller.signal,
                    }
                );

                // La recherche est réservée aux membres connectés
                if (response.status === 401) {
                    router.push("/connexion");
                    return;
                }

                const data = await response.json();

                if (!response.ok) {
                    setSearchError(
                        data.error ?? "Impossible de rechercher les jeux."
                    );
                    return;
                }

                // Enregistre les résultats de la recherche
                setGames(data.games);
                setHasSearched(true);

            } catch {
                // Ignore les requêtes annulées volontairement
                if (!controller.signal.aborted) {
                    setSearchError(
                        "Impossible de contacter le serveur."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsSearching(false);
                }
            }

        }, 300);

        // Nettoyage lors d'une nouvelle saisie
        // ou lorsque l'utilisateur quitte la page
        return () => {
            clearTimeout(timeout);
            controller.abort();
        };

    }, [search, selectedGame, router]);

    // Supprime l'erreur d'un champ lorsque l'utilisateur le modifie
    function clearFieldError(field: string) {
        setFieldErrors((previousErrors) => {
            const updatedErrors = { ...previousErrors };
            delete updatedErrors[field];
            return updatedErrors;
        });
    }

    // Modification du champ de recherche
    function handleSearch(value: string) {
        setSearch(value);
        setSelectedGame(null);
        setGames([]);
        setSearchError("");
        setHasSearched(false);
        setIsSearching(false);
        clearFieldError("rawgId");
        setExistingSlug(null);
    }

    // Sélection d'un jeu parmi les suggestions
    function handleSelectGame(game: Game) {
        setSelectedGame(game);
        setSearch(game.name);
        setGames([]);
        setSearchError("");
        setHasSearched(false);
        setIsSearching(false);
        clearFieldError("rawgId");
        setExistingSlug(null);
    }

    // Envoi du formulaire au back-end
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {

        // Empêche le rechargement automatique de la page
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        // Réinitialise les anciennes erreurs
        setFieldErrors({});
        setGeneralError("");
        setExistingSlug(null);

        // Vérifie qu'un jeu a réellement été sélectionné
        if (!selectedGame) {
            setFieldErrors({
                rawgId: "Choisis un jeu dans la liste.",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/challenges", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: title.trim(),
                    description: description.trim(),
                    rules: rules.trim(),
                    difficulty,
                    rawgId: selectedGame.rawgId,
                }),
            });

            // Utilisateur non connecté
            if (response.status === 401) {
                router.push("/connexion");
                return;
            }

            const data = await response.json();

            // Défi créé avec succès
            if (response.status === 201) {
                router.push(`/defis/${data.challenge.slug}`);
                return;
            }

            // Erreurs de validation du formulaire
            if (response.status === 400) {

                const errors: Record<string, string> = {};

                if (Array.isArray(data.details)) {
                    data.details.forEach((detail: FieldError) => {
                        if (detail.field) {
                            errors[detail.field] = detail.message;
                        }
                    });
                }

                setFieldErrors(errors);
                setGeneralError(
                    data.error ?? "Vérifie les informations du formulaire."
                );

                return;
            }

            // Un défi identique existe déjà
            if (response.status === 409) {
                setGeneralError(data.error);

                if (data.existingSlug) {
                    setExistingSlug(data.existingSlug);
                }

                return;
            }

            // Autres erreurs du serveur
            setGeneralError(
                data.error ?? "Une erreur est survenue. Réessaie plus tard."
            );

        } catch {
            setGeneralError("Impossible de contacter le serveur.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className={styles.page}>

            {/* Fil d'Ariane */}
            <nav
                className={styles.breadcrumb}
                aria-label="Fil d'Ariane"
            >
                <Link href="/">Accueil</Link>
                <span aria-hidden="true"> / </span>
                <Link href="/defis">Défis</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">
                    Proposer un défi
                </span>
            </nav>

            {/* En-tête de la page */}
            <header className={styles.heading}>
                <h1>Proposer un défi</h1>
                <p>Les champs marqués * sont obligatoires.</p>
            </header>

            <div className={styles.layout}>

                {/* Formulaire de création */}
                <form
                    className={styles.form}
                    onSubmit={handleSubmit}
                    noValidate
                >

                    {/* Titre du défi */}
                    <div className={styles.field}>
                        <label htmlFor="title">
                            Titre du défi *
                        </label>

                        <input
                            id="title"
                            name="title"
                            type="text"
                            placeholder="Ex. Finir le jeu sans armure"
                            value={title}
                            onChange={(event) => {
                                setTitle(event.target.value);
                                clearFieldError("title");
                                setExistingSlug(null);
                            }}
                            minLength={5}
                            maxLength={120}
                            aria-invalid={Boolean(fieldErrors.title)}
                            aria-describedby={
                                fieldErrors.title
                                    ? "title-help title-error"
                                    : "title-help"
                            }
                            required
                        />

                        <p id="title-help" className={styles.help}>
                            Résume toutes les contraintes importantes
                            de ton défi.
                        </p>

                        {fieldErrors.title && (
                            <p id="title-error" className={styles.fieldError}>
                                {fieldErrors.title}
                            </p>
                        )}
                    </div>

                    {/* Recherche du jeu */}
                    <div className={styles.field}>
                        <label htmlFor="game">
                            Jeu *
                        </label>

                        <div className={styles.searchWrapper}>
                            <Search aria-hidden="true" />

                            <input
                                id="game"
                                name="game"
                                type="search"
                                placeholder="Rechercher un jeu"
                                value={search}
                                onChange={(event) =>
                                    handleSearch(event.target.value)
                                }
                                maxLength={100}
                                autoComplete="off"
                                aria-invalid={Boolean(fieldErrors.rawgId)}
                                aria-describedby={
                                    fieldErrors.rawgId
                                        ? "game-help game-error"
                                        : "game-help"
                                }
                                required
                            />
                        </div>

                        {/* État de la recherche */}
                        {isSearching && (
                            <p className={styles.help} role="status">
                                Recherche en cours...
                            </p>
                        )}

                        {/* Suggestions de jeux */}
                        {games.length > 0 && !selectedGame && (
                            <ul
                                className={styles.suggestions}
                                aria-label="Suggestions de jeux"
                            >
                                {games.map((game) => (
                                    <li key={game.rawgId}>
                                        <button
                                            type="button"
                                            className={styles.suggestion}
                                            onClick={() =>
                                                handleSelectGame(game)
                                            }
                                        >
                                            <span className={styles.gameThumbnail}>
                                                {game.coverUrl ? (
                                                    <Image
                                                        src={game.coverUrl}
                                                        alt=""
                                                        fill
                                                        sizes="48px"
                                                        className={styles.coverImage}
                                                    />
                                                ) : (
                                                    <Gamepad2 aria-hidden="true" />
                                                )}
                                            </span>

                                            <span>{game.name}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {/* Aucun résultat */}
                        {hasSearched &&
                            !isSearching &&
                            games.length === 0 &&
                            !selectedGame && (
                                <p className={styles.help} role="status">
                                    Aucun jeu trouvé.
                                </p>
                            )}

                        {/* Confirmation du jeu sélectionné */}
                        {selectedGame && (
                            <p className={styles.selectedGame} role="status">
                                <Check aria-hidden="true" />
                                Jeu sélectionné : {selectedGame.name}
                            </p>
                        )}

                        {searchError && (
                            <p className={styles.fieldError} role="alert">
                                {searchError}
                            </p>
                        )}

                        <p id="game-help" className={styles.help}>
                            Suggestions fournies par l&apos;API RAWG
                            pendant la saisie.
                        </p>

                        {fieldErrors.rawgId && (
                            <p id="game-error" className={styles.fieldError}>
                                {fieldErrors.rawgId}
                            </p>
                        )}
                    </div>

                    {/* Description du défi */}
                    <div className={styles.field}>
                        <label htmlFor="description">
                            Description *
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            placeholder="En quoi consiste le défi ?"
                            rows={4}
                            value={description}
                            onChange={(event) => {
                                setDescription(event.target.value);
                                clearFieldError("description");
                            }}
                            minLength={20}
                            maxLength={2000}
                            aria-invalid={Boolean(fieldErrors.description)}
                            aria-describedby={
                                fieldErrors.description
                                    ? "description-error"
                                    : undefined
                            }
                            required
                        />

                        {fieldErrors.description && (
                            <p
                                id="description-error"
                                className={styles.fieldError}
                            >
                                {fieldErrors.description}
                            </p>
                        )}
                    </div>

                    {/* Règles du défi */}
                    <div className={styles.field}>
                        <label htmlFor="rules">
                            Règles *
                        </label>

                        <textarea
                            id="rules"
                            name="rules"
                            placeholder="Une règle par ligne"
                            rows={4}
                            value={rules}
                            onChange={(event) => {
                                setRules(event.target.value);
                                clearFieldError("rules");
                            }}
                            minLength={10}
                            maxLength={2000}
                            aria-invalid={Boolean(fieldErrors.rules)}
                            aria-describedby={
                                fieldErrors.rules
                                    ? "rules-error"
                                    : undefined
                            }
                            required
                        />

                        {fieldErrors.rules && (
                            <p id="rules-error" className={styles.fieldError}>
                                {fieldErrors.rules}
                            </p>
                        )}
                    </div>

                    {/* Sélection de la difficulté */}
                    <fieldset
                        className={styles.difficultyField}
                        aria-describedby={
                            fieldErrors.difficulty
                                ? "difficulty-error"
                                : undefined
                        }
                    >
                        <legend>Difficulté *</legend>

                        <div className={styles.difficultyOptions}>
                            {difficulties.map((level) => (
                                <label
                                    key={level}
                                    className={styles.difficultyOption}
                                >
                                    <input
                                        type="radio"
                                        name="difficulty"
                                        value={level}
                                        checked={difficulty === level}
                                        onChange={() => {
                                            setDifficulty(level);
                                            clearFieldError("difficulty");
                                        }}
                                        required
                                    />

                                    <DifficultyBadge difficulty={level} />
                                </label>
                            ))}
                        </div>

                        {fieldErrors.difficulty && (
                            <p
                                id="difficulty-error"
                                className={styles.fieldError}
                            >
                                {fieldErrors.difficulty}
                            </p>
                        )}
                    </fieldset>

                    {/* Erreur générale ou défi déjà existant */}
                    {generalError && (
                        <div className={styles.errorBox} role="alert">
                            <p>{generalError}</p>

                            {existingSlug && (
                                <Link href={`/defis/${existingSlug}`}>
                                    Va le relever !
                                </Link>
                            )}
                        </div>
                    )}

                    {/* Boutons du formulaire */}
                    <div className={styles.actions}>
                        <Link
                            href="/defis"
                            className={styles.cancelButton}
                        >
                            Annuler
                        </Link>

                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isSubmitting}
                        >
                            <Check aria-hidden="true" />

                            {isSubmitting
                                ? "Publication en cours..."
                                : "Publier le défi"}
                        </button>
                    </div>

                </form>

                {/* Colonne latérale */}
                <aside className={styles.sidebar}>

                    {/* Conseils de création */}
                    <section className={styles.advice}>
                        <h2>Conseils</h2>

                        <ul>
                            <li>Un titre court qui dit tout.</li>
                            <li>Des règles vérifiables sur une vidéo.</li>
                            <li>Préciser ce qui est autorisé.</li>
                        </ul>
                    </section>

                    {/* Aperçu dynamique du futur défi */}
                    <section className={styles.preview}>
                        <h2>Aperçu de la carte</h2>

                        <article className={styles.previewCard}>

                            <div className={styles.previewImage}>

                                {selectedGame?.coverUrl ? (
                                    <Image
                                        src={selectedGame.coverUrl}
                                        alt=""
                                        fill
                                        sizes="(max-width: 1023px) 100vw, 400px"
                                        className={styles.coverImage}
                                    />
                                ) : (
                                    <Gamepad2 aria-hidden="true" />
                                )}

                                <span className={styles.gameName}>
                                    {selectedGame?.name ?? "Nom du jeu"}
                                </span>
                            </div>

                            <div className={styles.previewContent}>
                                <h3>
                                    {title.trim() || "Titre du défi"}
                                </h3>

                                <div className={styles.previewDetails}>
                                    <DifficultyBadge
                                        difficulty={difficulty}
                                    />

                                    <span
                                        className={styles.votes}
                                        aria-label="0 vote"
                                    >
                                        <Heart aria-hidden="true" />
                                        0
                                    </span>
                                </div>
                            </div>

                        </article>
                    </section>

                </aside>

            </div>

        </main>
    );
}