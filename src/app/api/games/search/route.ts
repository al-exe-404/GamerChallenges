import { NextResponse, type NextRequest } from "next/server";
import { StatusCodes } from "http-status-codes";
import { getSessionFromRequest } from "@/lib/session";
import { searchAndSaveGames } from "@/services/game.service";
import { z } from "zod";

// Validation du terme recherché
const searchSchema = z.string().trim().min(2).max(100);

export async function GET(request: NextRequest) {
  try {
    // Vérification de la connexion du membre
    const session = await getSessionFromRequest(request);

    if (!session) {
      return NextResponse.json(
        { error: "Tu n'es pas connecté." },
        { status: StatusCodes.UNAUTHORIZED },
      );
    }

    // Récupération du paramètre q dans l'URL
    const search = request.nextUrl.searchParams.get("q");

    // safeParse() vérifie que le paramètre est valide
    const result = searchSchema.safeParse(search);

    if (!result.success) {
      return NextResponse.json(
        { error: "La recherche doit contenir entre 2 et 100 caractères." },
        { status: StatusCodes.BAD_REQUEST },
      );
    }

    // Recherche RAWG et enregistrement des jeux en base
    const games = await searchAndSaveGames(result.data);

    return NextResponse.json({ games: games }, { status: StatusCodes.OK });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Une erreur est survenue pendant la recherche." },
      { status: StatusCodes.INTERNAL_SERVER_ERROR },
    );
  }
}
