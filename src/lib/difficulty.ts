// Les quatre niveaux de difficulté
export type Difficulty = "easy" | "medium" | "hard" | "extreme";

// Traduction des difficultés pour l'affichage
export const difficultyLabels: Record<Difficulty, string> = {
    easy: "Facile",
    medium: "Moyen",
    hard: "Difficile",
    extreme: "Extrême",
};