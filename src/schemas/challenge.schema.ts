// Schémas Zod des défis : paramètres de la liste (GET) et formulaire de création (POST)
import { z } from "zod";

// Les 4 valeurs de l'enum Difficulty de Prisma, réutilisées par les deux schémas
const DIFFICULTIES = ["easy", "medium", "hard", "extreme"] as const;
const DIFFICULTY_MESSAGE = "La difficulté doit être easy, medium, hard ou extreme.";

// ─────────────────────────────────────────────
// LISTE DES DÉFIS (GET) : paramètres de l'URL
// ─────────────────────────────────────────────

export const listChallengesSchema = z.object({
  // Les 4 valeurs de l'enum Difficulty de Prisma
  difficulty: z
    .enum(DIFFICULTIES, {
      message: DIFFICULTY_MESSAGE,
    })
    .optional(),
  // Slug du jeu, ex. "elden-ring"
  game: z
    .string()
    .trim()
    .min(1, "Le jeu ne peut pas être vide.")
    .max(100, "Le jeu ne doit pas dépasser 100 caractères.")
    .optional(),
  // Recherche dans le titre du défi
  search: z
    .string()
    .trim()
    .min(1, "La recherche ne peut pas être vide.")
    .max(100, "La recherche ne doit pas dépasser 100 caractères.")
    .optional(),
  // recent = les plus récents d'abord, popular = les plus votés d'abord
  sort: z
    .enum(["recent", "popular"], {
      message: "Le tri doit être recent ou popular.",
    })
    .default("recent"),
  // Dans une URL tout est du texte : coerce convertit "2" en 2 avant de vérifier que c'est un entier
  page: z.coerce
    .number({ message: "La page doit être un nombre." })
    .int("La page doit être un nombre entier.")
    .min(1, "La page doit être supérieure ou égale à 1.")
    .default(1),
  // Plafond à 50 : on ne laisse pas un visiteur demander 10 000 défis d'un coup
  limit: z.coerce
    .number({ message: "La limite doit être un nombre." })
    .int("La limite doit être un nombre entier.")
    .min(1, "La limite doit être d'au moins 1.")
    .max(50, "La limite ne peut pas dépasser 50 défis par page.")
    .default(12),
});

// ─────────────────────────────────────────────
// CRÉATION D'UN DÉFI (POST) : formulaire envoyé en JSON
// ─────────────────────────────────────────────

// Pas de userId ni de slug ici : l'auteur vient de la session, le slug est calculé à partir du titre
// (un z.object ignore les champs qu'il ne connaît pas : un "userId" envoyé par un pirate est supprimé)
export const createChallengeSchema = z.object({
  title: z
    .string({ message: "Le titre est obligatoire." })
    .trim()
    .min(5, "Le titre doit contenir au moins 5 caractères.")
    // 120 : la taille de la colonne title en base (VarChar(120))
    .max(120, "Le titre ne doit pas dépasser 120 caractères."),
  description: z
    .string({ message: "La description est obligatoire." })
    .trim()
    .min(20, "La description doit contenir au moins 20 caractères.")
    .max(2000, "La description ne doit pas dépasser 2000 caractères."),
  rules: z
    .string({ message: "Les règles sont obligatoires." })
    .trim()
    .min(10, "Les règles doivent contenir au moins 10 caractères.")
    .max(2000, "Les règles ne doivent pas dépasser 2000 caractères."),
  difficulty: z.enum(DIFFICULTIES, { message: DIFFICULTY_MESSAGE }),
  // Identifiant du jeu chez RAWG (renvoyé par la recherche de jeux) : un nombre, pas du texte
  // Le jeu n'est enregistré dans notre base qu'au moment de la création du défi
  rawgId: z
    .number({ message: "Choisis un jeu dans la liste." })
    .int("Choisis un jeu dans la liste.")
    .positive("Choisis un jeu dans la liste."),
});

// z.infer : les types des données validées, utilisés par le service
export type ListChallengesFilters = z.infer<typeof listChallengesSchema>;
export type CreateChallengeInput = z.infer<typeof createChallengeSchema>;