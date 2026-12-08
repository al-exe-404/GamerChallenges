// server-only empêche son utilisation côté navigateur : la clé API reste protégée
import "server-only";

// Structure des données utiles renvoyées par RAWG
export type RawgGame = {
  id: number;
  name: string;
  slug: string;
  background_image: string | null;
};

// Recherche des jeux vidéo sur l'API RAWG
export async function searchRawgGames(search: string): Promise<RawgGame[]> {
  const apiKey = process.env.RAWG_API_KEY;

  if (!apiKey) {
    throw new Error("La clé API RAWG est manquante.");
  }

  const url = new URL("https://api.rawg.io/api/games");

  url.searchParams.set("key", apiKey);
  url.searchParams.set("search", search);
  url.searchParams.set("page_size", "10");

  const response = await fetch(url.toString(), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les jeux depuis RAWG.");
  }

  const data: { results: RawgGame[] } = await response.json();

  return data.results;
}
