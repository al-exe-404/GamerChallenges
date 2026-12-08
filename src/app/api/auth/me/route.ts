// Renvoie l'utilisateur connecté (utilisé par le front pour savoir qui est connecté)
import { NextResponse, type NextRequest } from "next/server";
import { StatusCodes } from "http-status-codes";
import { getSessionFromRequest, clearAuthCookie } from "@/lib/session";
import { getPublicUserById } from "@/services/auth.service";

// NextRequest (au lieu de Request) donne accès à request.cookies
export async function GET(request: NextRequest) {
  try {
    const session = await getSessionFromRequest(request);

    if (!session) {
      return NextResponse.json({ error: "Tu n'es pas connecté." }, { status: StatusCodes.UNAUTHORIZED });
    }

    // On revérifie en base : le compte a pu être supprimé depuis la création du jeton
    const user = await getPublicUserById(session.userId);

    if (!user) {
      const response = NextResponse.json({ error: "Tu n'es pas connecté." }, { status: StatusCodes.UNAUTHORIZED });
      clearAuthCookie(response); // jeton d'un compte qui n'existe plus : on nettoie
      return response;
    }

    return NextResponse.json({ user: user }, { status: StatusCodes.OK });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Une erreur est survenue, réessaie plus tard." },
      { status: StatusCodes.INTERNAL_SERVER_ERROR }
    );
  }
}