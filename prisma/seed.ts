// Seed : remplit la base avec des données de test (développement uniquement)
// Lancement : npx prisma db seed (la commande est déclarée dans prisma.config.ts)

import "dotenv/config"; // le seed tourne hors de Next.js : on charge le .env nous-mêmes
import { PrismaPg } from "@prisma/adapter-pg";
import * as argon2 from "argon2";
import { PrismaClient } from "../src/generated/prisma/client"; // import relatif : l'alias @/ est réservé à Next.js

// Client Prisma propre au seed (même principe que src/lib/prisma.ts)
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// ─────────────────────────────────────────────
// DONNÉES DE TEST (reprises de la maquette)
// ─────────────────────────────────────────────

// Mot de passe commun aux 3 comptes de test
const TEST_PASSWORD = "Motdepasse123!";

const users = [
  { pseudo: "al-exe-404", email: "alex@gamerchallenges.test", role: "admin" as const },
  { pseudo: "ArnaudB", email: "arnaud@gamerchallenges.test", role: "member" as const },
  { pseudo: "Laulau", email: "laureen@gamerchallenges.test", role: "member" as const },
];
// "as const" : TypeScript garde la valeur exacte ("admin") au lieu de string,
// ce qui correspond au type de l'enum Role attendu par Prisma

// rawgId et slug réels de RAWG (copiés tels quels, même avec une faute comme "fornite") :
// une recherche RAWG reconnaît ces jeux par leur rawgId et les met à jour au lieu de les dupliquer,
// et aucun autre jeu (ex. Hades (2016), slug "hades") ne peut les écraser par le slug
const games = [
  { rawgId: 326243, name: "Elden Ring", slug: "elden-ring", coverUrl: "https://media.rawg.io/media/games/b29/b294fdd866dcdb643e7bab370a552855.jpg" },
  { rawgId: 22121, name: "Celeste", slug: "celeste", coverUrl: "https://media.rawg.io/media/games/594/59487800889ebac294c7c2c070d02356.jpg" },
  { rawgId: 9767, name: "Hollow Knight", slug: "hollow-knight", coverUrl: "https://media.rawg.io/media/games/4cf/4cfc6b7f1850590a4634b08bfab308ab.jpg" },
  { rawgId: 27976, name: "Mario Kart 8", slug: "mario-kart-8", coverUrl: "https://media.rawg.io/media/games/7df/7dfbdcb58a03fcddc68479454fc1f7de.jpg" },
  { rawgId: 22509, name: "Minecraft", slug: "minecraft", coverUrl: "https://media.rawg.io/media/games/b4e/b4e4c73d5aa4ec66bbf75375c4847a2b.jpg" },
  { rawgId: 274755, name: "Hades", slug: "hades-2018", coverUrl: "https://media.rawg.io/media/games/1f4/1f47a270b8f241e4676b14d39ec620f7.jpg" },
  { rawgId: 47137, name: "Fortnite Battle Royale", slug: "fornite-battle-royale", coverUrl: "https://media.rawg.io/media/games/dcb/dcbb67f371a9a28ea38ffd73ee0f53f3.jpg" },
  { rawgId: 28026, name: "Super Mario Odyssey", slug: "super-mario-odyssey", coverUrl: "https://media.rawg.io/media/games/267/267bd0dbc496f52692487d07d014c061.jpg" },
];

// Slugs des défis au même format que la route de création : slugify("<slug du jeu> <titre>")
const challenges = [
  {
    title: "Finir le jeu sans armure",
    slug: "elden-ring-finir-le-jeu-sans-armure",
    gameSlug: "elden-ring",
    authorPseudo: "al-exe-404",
    difficulty: "extreme" as const,
    description: "Terminer Elden Ring du début au boss final sans porter la moindre pièce d'armure.",
    rules: "Aucune armure équipée de toute la partie. Armes, sorts et cendres de guerre autorisés. La vidéo doit montrer l'équipement au début et avant le boss final.",
  },
  {
    title: "Chapitre 7 sans mourir",
    slug: "celeste-chapitre-7-sans-mourir",
    gameSlug: "celeste",
    authorPseudo: "Laulau",
    difficulty: "hard" as const,
    description: "Gravir le sommet de Celeste (chapitre 7) sans une seule mort.",
    rules: "Compteur de morts visible à 0 à la fin du chapitre. Mode assistance interdit.",
  },
  {
    title: "Battre le Radiance sans soin",
    slug: "hollow-knight-battre-le-radiance-sans-soin",
    gameSlug: "hollow-knight",
    authorPseudo: "ArnaudB",
    difficulty: "hard" as const,
    description: "Vaincre le Radiance sans jamais utiliser le soin (Focus).",
    rules: "Aucun soin pendant tout le combat. Les charmes sont autorisés, sauf ceux qui rendent de la vie.",
  },
  {
    title: "Tour complet sans saut",
    slug: "mario-kart-8-tour-complet-sans-saut",
    gameSlug: "mario-kart-8",
    authorPseudo: "Laulau",
    difficulty: "medium" as const,
    description: "Boucler un tour de circuit sans utiliser le saut (dérapage) une seule fois.",
    rules: "Circuit au choix en 150cc. Aucun saut ni dérapage pendant le tour, la vidéo doit montrer la manette ou les commandes.",
  },
  {
    title: "Base autonome en un jour",
    slug: "minecraft-base-autonome-en-un-jour",
    gameSlug: "minecraft",
    authorPseudo: "al-exe-404",
    difficulty: "medium" as const,
    description: "Construire une base avec ferme automatique et éclairage complet en un seul jour de jeu.",
    rules: "Nouveau monde en mode survie. Tout doit être construit entre le premier lever et le premier coucher de soleil.",
  },
  {
    title: "Any% en moins de 2 h",
    slug: "hades-2018-any-en-moins-de-2-h",
    gameSlug: "hades-2018",
    authorPseudo: "ArnaudB",
    difficulty: "hard" as const,
    description: "S'échapper des Enfers une première fois en moins de deux heures de jeu.",
    rules: "Nouvelle sauvegarde. Le chronomètre du jeu doit être affiché à l'écran du début à la fin.",
  },
  {
    title: "Gagner sans construire",
    slug: "fornite-battle-royale-gagner-sans-construire",
    gameSlug: "fornite-battle-royale",
    authorPseudo: "Laulau",
    difficulty: "medium" as const,
    description: "Remporter une partie solo en mode classique sans poser une seule construction.",
    rules: "Mode solo avec construction activée, mais aucune construction posée de la partie.",
  },
  {
    title: "Finir sans ramasser de pièce",
    slug: "super-mario-odyssey-finir-sans-ramasser-de-piece",
    gameSlug: "super-mario-odyssey",
    authorPseudo: "al-exe-404",
    difficulty: "extreme" as const,
    description: "Terminer Super Mario Odyssey sans ramasser une seule pièce.",
    rules: "Compteur de pièces visible à 0 avant chaque royaume. Les pièces obligatoires (scénario) sont tolérées.",
  },
];

// Participations : un pseudo + le slug du défi relevé + l'identifiant YouTube (11 caractères)
// (vidéo de test provisoire : à remplacer par de vrais gameplays avant la démo)
const participations = [
  { pseudo: "Laulau", challengeSlug: "elden-ring-finir-le-jeu-sans-armure", youtubeId: "dQw4w9WgXcQ", comment: "Le boss final m'a pris 40 essais !" },
  { pseudo: "ArnaudB", challengeSlug: "elden-ring-finir-le-jeu-sans-armure", youtubeId: "dQw4w9WgXcQ", comment: "Run complète en une soirée." },
  { pseudo: "al-exe-404", challengeSlug: "celeste-chapitre-7-sans-mourir", youtubeId: "dQw4w9WgXcQ", comment: null },
  { pseudo: "ArnaudB", challengeSlug: "mario-kart-8-tour-complet-sans-saut", youtubeId: "dQw4w9WgXcQ", comment: "Rainbow Road, évidemment." },
];

// ─────────────────────────────────────────────
// LE SEED
// ─────────────────────────────────────────────

async function main() {
  // 1. On vide les tables : enfants d'abord, parents ensuite,
  //    sinon les clés étrangères bloquent la suppression
  await prisma.participationVote.deleteMany();
  await prisma.challengeVote.deleteMany();
  await prisma.participation.deleteMany();
  await prisma.challenge.deleteMany();
  await prisma.game.deleteMany();
  await prisma.user.deleteMany();
  console.log("Tables vidées");

  // 2. Utilisateurs (le hash est calculé une fois et réutilisé pour les 3 comptes)
  const passwordHash = await argon2.hash(TEST_PASSWORD);

  // Objet "pseudo → id" pour retrouver facilement les ids plus bas
  const userIds: Record<string, number> = {};

  for (const user of users) {
    const created = await prisma.user.create({
      data: {
        pseudo: user.pseudo,
        email: user.email,
        passwordHash: passwordHash,
        role: user.role,
        termsAcceptedAt: new Date(), // obligatoire : un compte = des CGU acceptées
      },
    });
    userIds[user.pseudo] = created.id;
  }
  console.log(`${users.length} utilisateurs créés`);

  // 3. Jeux (objet "slug → id", même principe)
  const gameIds: Record<string, number> = {};

  for (const game of games) {
    const created = await prisma.game.create({ data: game });
    gameIds[game.slug] = created.id;
  }
  console.log(`${games.length} jeux créés`);

  // 4. Défis : on remplace gameSlug et authorPseudo par les vrais ids
  const challengeIds: Record<string, number> = {};

  for (const challenge of challenges) {
    const created = await prisma.challenge.create({
      data: {
        title: challenge.title,
        slug: challenge.slug,
        description: challenge.description,
        rules: challenge.rules,
        difficulty: challenge.difficulty,
        gameId: gameIds[challenge.gameSlug],
        userId: userIds[challenge.authorPseudo],
      },
    });
    challengeIds[challenge.slug] = created.id;
  }
  console.log(`${challenges.length} défis créés`);

  // 5. Participations
  const participationIds: number[] = [];

  for (const participation of participations) {
    const created = await prisma.participation.create({
      data: {
        youtubeId: participation.youtubeId,
        comment: participation.comment,
        userId: userIds[participation.pseudo],
        challengeId: challengeIds[participation.challengeSlug],
      },
    });
    participationIds.push(created.id);
  }
  console.log(`${participations.length} participations créées`);

  // 6. Votes sur les défis
  // createMany : insère plusieurs lignes en une seule requête SQL
  await prisma.challengeVote.createMany({
    data: [
      { userId: userIds["ArnaudB"], challengeId: challengeIds["elden-ring-finir-le-jeu-sans-armure"] },
      { userId: userIds["Laulau"], challengeId: challengeIds["elden-ring-finir-le-jeu-sans-armure"] },
      { userId: userIds["al-exe-404"], challengeId: challengeIds["celeste-chapitre-7-sans-mourir"] },
      { userId: userIds["ArnaudB"], challengeId: challengeIds["celeste-chapitre-7-sans-mourir"] },
      { userId: userIds["Laulau"], challengeId: challengeIds["hades-2018-any-en-moins-de-2-h"] },
    ],
  });

  // 7. Votes sur les participations (participationIds[0] = la 1re de la liste, etc.)
  await prisma.participationVote.createMany({
    data: [
      { userId: userIds["al-exe-404"], participationId: participationIds[0] },
      { userId: userIds["ArnaudB"], participationId: participationIds[0] },
      { userId: userIds["al-exe-404"], participationId: participationIds[1] },
      { userId: userIds["Laulau"], participationId: participationIds[2] },
    ],
  });
  console.log("Votes créés");
}

// On lance main(), puis on ferme la connexion à la base dans tous les cas
main()
  .catch(function (error) {
    console.error("Erreur pendant le seed :", error);
    process.exit(1); // code 1 = échec (utile pour repérer l'erreur dans le terminal)
  })
  .finally(async function () {
    await prisma.$disconnect();
  });