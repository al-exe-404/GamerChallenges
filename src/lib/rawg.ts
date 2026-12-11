// server-only empêche son utilisation côté navigateur : la clé API reste protégée
import "server-only";

const RAWG_API_URL = "https://api.rawg.io/api";

// Structure des données utiles renvoyées par RAWG
export type RawgGame = {
  id: number;
  name: string;
  slug: string;
  background_image: string | null;
};

// Lit la clé API RAWG (plante si elle manque : mieux vaut le voir tout de suite)
function getApiKey() {
  const apiKey = process.env.RAWG_API_KEY;

  if (!apiKey) {
    throw new Error("La clé API RAWG est manquante.");
  }

  return apiKey;
}

// Recherche des jeux vidéo sur l'API RAWG (10 résultats maximum)
export async function searchRawgGames(search: string): Promise<RawgGame[]> {
  const url = new URL(`${RAWG_API_URL}/games`);

  url.searchParams.set("key", getApiKey());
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

// Récupère UN jeu sur RAWG à partir de son identifiant
// Renvoie null si RAWG ne connaît pas ce jeu (réponse 404)
export async function getRawgGameById(
  rawgId: number,
): Promise<RawgGame | null> {
  const url = new URL(`${RAWG_API_URL}/games/${rawgId}`);

  url.searchParams.set("key", getApiKey());

  const response = await fetch(url.toString(), {
    cache: "no-store",
  });

  // 404 = ce jeu n'existe pas chez RAWG : ce n'est pas une panne, on renvoie simplement null
  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Impossible de récupérer le jeu depuis RAWG.");
  }

  // Pour un seul jeu, RAWG renvoie directement l'objet (pas de tableau "results")
  const data: RawgGame = await response.json();

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    background_image: data.background_image,
  };
}
