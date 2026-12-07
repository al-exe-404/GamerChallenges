// Gestion du cookie qui transporte le JWT
import "server-only";
import type { NextRequest, NextResponse } from "next/server";
import { TOKEN_MAX_AGE_SECONDS, verifyToken } from "@/lib/jwt";

export const AUTH_COOKIE_NAME = "gc_token";

// Options de sécurité du cookie
const cookieOptions = {
  httpOnly: true, // illisible par le JavaScript du navigateur : une faille XSS ne peut pas voler le jeton
  secure: process.env.NODE_ENV === "production", // envoyé seulement en HTTPS (en local on est en HTTP)
  sameSite: "lax" as const, // pas envoyé lors des POST venant d'un autre site (protection CSRF)
  path: "/", // valable sur tout le site
};

// Pose le cookie sur la réponse (à la connexion ou à l'inscription)
export function setAuthCookie(response: NextResponse, token: string) {
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    ...cookieOptions,
    maxAge: TOKEN_MAX_AGE_SECONDS, // le cookie disparaît en même temps que le jeton expire (en secondes)
  });
}

// Supprime le cookie (à la déconnexion)
export function clearAuthCookie(response: NextResponse) {
  // maxAge à 0 : le navigateur supprime le cookie immédiatement
  response.cookies.set(AUTH_COOKIE_NAME, "", { ...cookieOptions, maxAge: 0 });
}

// Lit le cookie de la requête et renvoie { userId, role }, ou null si pas connecté / jeton invalide
export async function getSessionFromRequest(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}