// Schéma Zod : paramètres acceptés dans l'URL de la liste des défis (?difficulty=hard&sort=popular...)
import { z } from "zod";

export const listChallengesSchema = z.object({
  // Les 4 valeurs de l'enum Difficulty de Prisma
  difficulty: z
    .enum(["easy", "medium", "hard", "extreme"], {
      message: "La difficulté doit être easy, medium, hard ou extreme.",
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

// z.infer : le type des filtres validés, utilisé par le service
export type ListChallengesFilters = z.infer<typeof listChallengesSchema>;