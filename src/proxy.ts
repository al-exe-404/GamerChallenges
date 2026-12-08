import { NextResponse, type NextRequest } from "next/server";
import { getSessionFromRequest } from "@/lib/session";

// Intercepte les pages qui nécessitent une authentification.
export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Vérifie la présence et la validité du JWT.
  const session = await getSessionFromRequest(request);

  // Pages réservées aux utilisateurs connectés.
  const protectedPaths = ["/mon-compte", "/defis/nouveau"];

  const isProtectedPage = protectedPaths.some(function (path) {
    return pathname === path || pathname.startsWith(`${path}/`);
  });

  // Pages de connexion et d'inscription.
  const isAuthPage = pathname === "/connexion" || pathname === "/inscription";

  // Un visiteur non connecté ne peut pas accéder aux pages protégées.
  if (isProtectedPage && !session) {
    return NextResponse.redirect(new URL("/connexion", request.url));
  }

  // Un utilisateur déjà connecté n'a pas besoin de revenir
  // sur les pages de connexion ou d'inscription.
  if (isAuthPage && session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// Le proxy intervient uniquement sur les routes concernées.
export const config = {
  matcher: [
    "/mon-compte/:path*",
    "/defis/nouveau/:path*",
    "/connexion",
    "/inscription",
  ],
};
