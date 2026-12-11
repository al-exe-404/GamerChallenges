// Jeux vidéo : recherche sur RAWG et enregistrement dans notre base
import "server-only";
import { prisma } from "@/lib/prisma";
import { getRawgGameById, searchRawgGames } from "@/lib/rawg";

// Recherche des jeux sur RAWG, SANS rien enregistrer
// Utilisée pendant la saisie dans le formulaire : on renvoie juste de quoi afficher la liste
export async function searchGames(search: string) {
  const rawgGames = await searchRawgGames(search);

  // map : transforme chaque jeu RAWG en un objet au format de notre application
  return rawgGames.map(function (rawgGame) {
    return {
      rawgId: rawgGame.id,
      name: rawgGame.name,
      slug: rawgGame.slug,
      coverUrl: rawgGame.background_image,
    };
  });
}

// Renvoie le jeu de notre base correspondant à cet identifiant RAWG, en l'enregistrant si besoin
// Utilisée à la création d'un défi : seuls les jeux vraiment utilisés entrent dans notre base.
// Un jeu est reconnu UNIQUEMENT par son rawgId (plus par son slug : c'était la cause du bug Hades / Hades (2016)).
// Renvoie null si RAWG ne connaît pas ce jeu.
export async function saveGameFromRawg(rawgId: number) {
  // 1. Déjà en base ? On le renvoie directement, sans appeler RAWG
  const existingGame = await prisma.game.findUnique({
    where: { rawgId: rawgId },
  });

  if (existingGame) {
    return existingGame;
  }

  // 2. Sinon, on redemande ses infos à RAWG.
  // On ne fait jamais confiance au nom ou à l'image envoyés par le formulaire :
  // seul le rawgId vient du navigateur, le reste vient de RAWG.
  const rawgGame = await getRawgGameById(rawgId);

  if (!rawgGame) {
    return null;
  }

  const gameData = {
    name: rawgGame.name,
    slug: rawgGame.slug,
    coverUrl: rawgGame.background_image,
  };

  // 3. upsert = "update ou insert" : crée le jeu, ou le met à jour si quelqu'un vient de l'enregistrer
  // au même instant (deux créations de défi simultanées sur un nouveau jeu)
  // ...gameData recopie name, slug et coverUrl dans l'objet, à côté de rawgId
  return prisma.game.upsert({
    where: { rawgId: rawgId },
    update: gameData,
    create: { rawgId: rawgId, ...gameData },
  });
}
