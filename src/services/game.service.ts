import "server-only";
import { prisma } from "@/lib/prisma";
import { searchRawgGames } from "@/lib/rawg";

// Recherche les jeux sur RAWG et les enregistre dans notre base
export async function searchAndSaveGames(search: string) {
  const rawgGames = await searchRawgGames(search);

  const savedGames = [];

  for (const rawgGame of rawgGames) {
    // On vérifie si le jeu existe déjà avec son identifiant RAWG ou son slug
    const existingGame = await prisma.game.findFirst({
      where: {
        OR: [{ rawgId: rawgGame.id }, { slug: rawgGame.slug }],
      },
    });

    let game;

    if (existingGame) {
      // Le jeu existe : on actualise ses informations
      game = await prisma.game.update({
        where: { id: existingGame.id },
        data: {
          rawgId: rawgGame.id,
          name: rawgGame.name,
          slug: rawgGame.slug,
          coverUrl: rawgGame.background_image,
        },
      });
    } else {
      // Le jeu n'existe pas : on l'ajoute
      game = await prisma.game.create({
        data: {
          rawgId: rawgGame.id,
          name: rawgGame.name,
          slug: rawgGame.slug,
          coverUrl: rawgGame.background_image,
        },
      });
    }

    savedGames.push(game);
  }

  return savedGames;
}
