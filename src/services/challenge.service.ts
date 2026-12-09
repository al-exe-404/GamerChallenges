// Logique métier des défis : seul fichier qui lit les défis en base (Prisma)
import "server-only";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import type { Prisma } from "@/generated/prisma/client";
import type { CreateChallengeInput, ListChallengesFilters } from "@/validation/challenge.schema";

// Champs renvoyés pour chaque défi de la liste (les infos d'une carte, rien de plus)
const challengeCardFields = {
  id: true,
  slug: true,
  title: true,
  difficulty: true,
  createdAt: true,
  // id du jeu : utile au front (lien vers le jeu) et aux tests
  game: { select: { id: true, name: true, slug: true, coverUrl: true } },
  // user peut être null : l'auteur a pu supprimer son compte (onDelete: SetNull)
  user: { select: { pseudo: true } },
  // _count : compte les votes et les participations liés, sans les charger
  _count: { select: { votes: true, participations: true } },
} as const;


// ─────────────────────────────────────────────
// LISTE DES DÉFIS
// ─────────────────────────────────────────────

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
// ─────────────────────────────────────────────
// CRÉATION D'UN DÉFI
// ─────────────────────────────────────────────

// Calcule un slug libre qui commence par le jeu : "elden-ring-finir-le-jeu-sans-armure"
// // Le -2, -3... n'est plus qu'un filet de sécurité : deux titres différents peuvent donner
// le même slug une fois nettoyés ("Sans dégât" et "Sans degat" sur le même jeu)
async function generateUniqueSlug(gameSlug: string,title: string) {
  const baseSlug = slugify(`${gameSlug} ${title}`);

  // Une seule requête : tous les slugs qui commencent pareil (elden-ring-finir-le-jeu, ...-2...)
  const similarChallenges = await prisma.challenge.findMany({
    where: { slug: { startsWith: baseSlug } },
    select: { slug: true },
  });

  // On range les slugs déjà pris dans une liste simple de textes
  const takenSlugs = similarChallenges.map(function (challenge) {
    return challenge.slug;
  });

  if (!takenSlugs.includes(baseSlug)) {
    return baseSlug;
  }

  // Le slug de base est pris : on essaie -2, -3... jusqu'à en trouver un libre
  let counter = 2;
  while (takenSlugs.includes(`${baseSlug}-${counter}`)) {
    counter++;
  }

  return `${baseSlug}-${counter}`;
}

// Crée un défi pour l'utilisateur connecté. userId vient TOUJOURS de la session (jamais du formulaire)
// Renvoie un objet avec un "status", pour que la route sache quoi répondre :
// - "game-not-found" : le jeu n'existe pas dans notre base
// - "duplicate"      : un défi avec le même titre existe déjà sur ce jeu (on renvoie son slug)
// - "created"        : le défi a été créé (on le renvoie)
// (as const garde la valeur exacte du statut : TypeScript sait alors quels champs vont avec chaque statut)
export async function createChallenge(data: CreateChallengeInput, userId: number) {
  // Le jeu doit déjà exister dans notre base (il y est en registré lors de la recherche RAWG)
  // On récupère aussi son slug, qui sert à construire celui du défi
  const game = await prisma.game.findUnique({
    where: { id: data.gameId },
    select: { id: true, slug: true },
  });

  if (!game) {
    return { status: "game-not-found" as const };
  }

  // Doublon: même titre (sans tenir compte des majucules) sur le même jeu
  const duplicate = await prisma.challenge.findFirst({
    where: {
      gameId: game.id,
      title: { equals: data.title, mode: "insensitive" },
    },
    select: { slug: true },
  });

  if (duplicate) {
    return { status: "duplicate" as const, slug: duplicate.slug };
  }

  const slug = await generateUniqueSlug(game.slug, data.title);

  const challenge = await prisma.challenge.create({
    data: {
      title: data.title,
      slug: slug,
      description: data.description,
      rules: data.rules,
      difficulty: data.difficulty,
      gameId: game.id,
      userId: userId,
    },
    select: challengeCardFields,
  });

  return { status: "created" as const, challenge: challenge };
  }
