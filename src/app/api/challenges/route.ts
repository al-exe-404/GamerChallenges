// Défis : liste publique (GET) et création réservée aux membres connectés (POST)
import { NextResponse, type NextRequest } from "next/server";
import { StatusCodes } from "http-status-codes";
import { Prisma } from "@/generated/prisma/client";
import { createChallengeSchema, listChallengesSchema } from "@/schemas/challenge.schema";
import { createChallenge, listChallenges } from "@/services/challenge.service";
import { getPublicUserById } from "@/services/auth.service";
import { clearAuthCookie, getSessionFromRequest } from "@/lib/session";

const SERVER_ERROR_MESSAGE = "Une erreur est survenue, réessaie plus tard.";
const NOT_CONNECTED_MESSAGE = "Tu dois être connecté pour proposer un défi.";

// ─────────────────────────────────────────────
// GET /api/challenges : liste des défis (publique)
// ─────────────────────────────────────────────

export async function GET(request: NextRequest) {
  try {
    // request.nextUrl.searchParams : les paramètres après le "?" de l'URL
    // Object.fromEntries les transforme en objet simple { difficulty: "hard", page: "2" } pour Zod
    const params = Object.fromEntries(request.nextUrl.searchParams);

    const result = listChallengesSchema.safeParse(params);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Certains filtres ne sont pas valides.",
          details: result.error.issues.map(function (issue) {
            return { field: issue.path.join("."), message: issue.message };
          }),
        },
        { status: StatusCodes.BAD_REQUEST }
      );
    }

    const data = await listChallenges(result.data);

    return NextResponse.json(data, { status: StatusCodes.OK });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: SERVER_ERROR_MESSAGE }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}

// ─────────────────────────────────────────────
// POST /api/challenges : proposer un défi (membres connectés)
// ─────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // 1. Qui fait la demande ? On lit le jeton du cookie
    const session = await getSessionFromRequest(request);

    if (!session) {
      return NextResponse.json({ error: NOT_CONNECTED_MESSAGE }, { status: StatusCodes.UNAUTHORIZED });
    }

    // 2. Le compte existe-t-il toujours ? (il a pu être supprimé depuis la création du jeton)
    const user = await getPublicUserById(session.userId);

    if (!user) {
      // Jeton valide mais compte disparu : on supprime le cookie, sinon le proxy croirait
      // l'utilisateur toujours connecté et le renverrait à l'accueil au lieu de /connexion
      const response = NextResponse.json({ error: NOT_CONNECTED_MESSAGE }, { status: StatusCodes.UNAUTHORIZED });
      clearAuthCookie(response);
      return response;
    }

    // 3. Les données du formulaire sont-elles valides ?
    const body = await request.json().catch(function () {
      return null;
    });

    const result = createChallengeSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Certaines informations ne sont pas valides.",
          details: result.error.issues.map(function (issue) {
            return { field: issue.path.join("."), message: issue.message };
          }),
        },
        { status: StatusCodes.BAD_REQUEST }
      );
    }

    // 4. Création : l'auteur est l'utilisateur connecté, jamais une valeur du formulaire
    const creation = await createChallenge(result.data, user.id);

    if (creation.status === "game-not-found") {
      // RAWG ne connaît pas ce rawgId (identifiant inventé ou jeu retiré de RAWG)
      const message = "Ce jeu est introuvable. Choisis un jeu dans la liste.";
      return NextResponse.json(
        { error: message, details: [{ field: "rawgId", message: message }] },
        { status: StatusCodes.BAD_REQUEST }
      );
    }

    if (creation.status === "duplicate") {
      // 409 + slug du défi existant : le front peut afficher un lien "Va le relever !"
      const message = "Ce défi existe déjà pour ce jeu.";
      return NextResponse.json(
        { error: message, existingSlug: creation.slug, details: [{ field: "title", message: message }] },
        { status: StatusCodes.CONFLICT }
      );
    }

    return NextResponse.json({ challenge: creation.challenge }, { status: StatusCodes.CREATED });
  } catch (error) {
    // P2002 = contrainte unique violée : deux créations au même instant
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json(
        { error: "Un défi avec un titre très proche vient d'être créé. Réessaie." },
        { status: StatusCodes.CONFLICT }
      );
    }

    console.error(error);
    return NextResponse.json({ error: SERVER_ERROR_MESSAGE }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}