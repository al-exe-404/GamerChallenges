// Logique métier des défis : seul fichier qui lit les défis en base (Prisma)
import "server-only";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma/client";
import type { ListChallengesFilters } from "@/validation/challenge.schema";

// Champs renvoyés pour chaque défi de la liste (les infos d'une carte, rien de plus)
const challengeCardFields = {
  id: true,
  slug: true,
  title: true,
  difficulty: true,
  createdAt: true,
  game: { select: { name: true, slug: true, coverUrl: true } },
  // user peut être null : l'auteur a pu supprimer son compte (onDelete: SetNull)
  user: { select: { pseudo: true } },
  // _count : compte les votes et les participations liés, sans les charger
  _count: { select: { votes: true, participations: true } },
} as const;

export async function listChallenges(filters: ListChallengesFilters) {
  // Prisma.ChallengeWhereInput : le type des conditions possibles sur un défi
  // On ajoute une condition seulement si le filtre a été demandé
  const where: Prisma.ChallengeWhereInput = {};

  if (filters.difficulty) {
    where.difficulty = filters.difficulty;
  }

  if (filters.game) {
    // Filtre sur une table liée : le défi dont le jeu a ce slug
    where.game = { slug: filters.game };
  }

  if (filters.search) {
    // contains + insensitive : le titre contient le texte, sans tenir compte des majuscules
    where.title = { contains: filters.search, mode: "insensitive" };
  }

  // Tri : par nombre de votes (puis date en cas d'égalité), ou par date seulement
  let orderBy: Prisma.ChallengeOrderByWithRelationInput[];

  if (filters.sort === "popular") {
    orderBy = [{ votes: { _count: "desc" } }, { createdAt: "desc" }];
  } else {
    orderBy = [{ createdAt: "desc" }];
  }

  // $transaction : lance les 2 requêtes ensemble (la page de défis + le nombre total pour la pagination)
  const [challenges, total] = await prisma.$transaction([
    prisma.challenge.findMany({
      where: where,
      orderBy: orderBy,
      // skip : combien de défis sauter (page 2 avec 12 par page = on saute les 12 premiers)
      skip: (filters.page - 1) * filters.limit,
      // take : combien de défis renvoyer
      take: filters.limit,
      select: challengeCardFields,
    }),
    prisma.challenge.count({ where: where }),
  ]);

  return {
    challenges: challenges,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total: total,
      // Math.ceil arrondit au-dessus : 13 défis à 12 par page = 2 pages
      totalPages: Math.ceil(total / filters.limit),
    },
  };
}

export async function getChallengeBySlug(slug: string) {
  return prisma.challenge.findUnique({
    where: {
      slug: slug,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      rules: true,
      difficulty: true,
      createdAt: true,

      // Informations du jeu associé au défi
      game: {
        select: {
          name: true,
          slug: true,
          coverUrl: true,
        },
      },

      // Pseudo de l'auteur (null si son compte a été supprimé)
      user: {
        select: {
          pseudo: true,
        },
      },

      // Nombre total de votes et de participations du défi
      _count: {
        select: {
          votes: true,
          participations: true,
        },
      },

      // Liste des participations
      participations: {
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          youtubeId: true,
          comment: true,
          createdAt: true,

          // Auteur de la participation
          user: {
            select: {
              pseudo: true,
            },
          },

          // Nombre de votes de cette participation
          _count: {
            select: {
              votes: true,
            },
          },
        },
      },
    },
  });
}
