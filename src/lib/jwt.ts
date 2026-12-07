// Création et vérification des jetons JWT (bibliothèque jose)
import "server-only"; // ce fichier ne doit jamais être envoyé au navigateur (il manipule le secret)
import { SignJWT, jwtVerify } from "jose";

// Algorithme de signature : pas un secret, mais imposé partout pour refuser les jetons "alg: none" 
// ou autres et ainsi éviter les falsification de jetons.
const JWT_ALGORITHM = "HS256";

// Durée de validité du jeton : 1 jour (même durée que le cookie)
const TOKEN_DURATION = "1d";
export const TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24;

// Ce que contient le jeton : seulement l'id et le rôle, rien de sensible (un JWT se décode facilement)
export type TokenPayload = {
  userId: number;
  role: "member" | "admin";
};

// jose ne prend pas le secret en texte : il veut sa version "en nombres" (des octets, type Uint8Array).
// TextEncoder convertit le texte en octets, ex. "abc" → [97, 98, 99]
function getSecretKey() {
  const secret = process.env.JWT_SECRET;

  // On bloque si le secret est absent ou trop court : mieux vaut planter qu'avoir des jetons faciles à forger
  // (ce message s'affiche dans le terminal du serveur, jamais dans le navigateur)
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET manquant ou trop court (32 caractères minimum) : vérifie ton fichier .env");
  }

  return new TextEncoder().encode(secret);
}

export async function signToken(payload: TokenPayload) {
  const token = await new SignJWT({ role: payload.role }) // "role" : notre champ à nous dans le payload
    .setProtectedHeader({ alg: JWT_ALGORITHM }) // header du jeton : l'algorithme (protégé par la signature)
    .setSubject(String(payload.userId)) // champ standard "sub" = à qui appartient le jeton (doit être un texte)
    .setIssuedAt() // champ standard "iat" = date de création
    .setExpirationTime(TOKEN_DURATION) // champ standard "exp" = date d'expiration
    .sign(getSecretKey());

  return token;
}

// Renvoie le contenu du jeton s'il est valide, ou null s'il est faux, modifié ou expiré
export async function verifyToken(token: string): Promise<TokenPayload | null> {
  // On récupère la clé AVANT le try : une erreur de configuration doit se voir, pas être avalée
  const secretKey = getSecretKey();

  try {
    // algorithms : on impose l'algorithme, un jeton signé autrement est refusé
    // (jwtVerify vérifie aussi tout seul la date d'expiration)
    const { payload } = await jwtVerify(token, secretKey, { algorithms: [JWT_ALGORITHM] });

    const userId = Number(payload.sub);
    const role = payload.role;

    // On ne renvoie le contenu que s'il a exactement la forme attendue
    if (Number.isInteger(userId) && (role === "member" || role === "admin")) {
      return { userId: userId, role: role };
    }

    return null;
  } catch {
    // Signature invalide, jeton modifié ou expiré : on ne dit pas pourquoi
    return null;
  }
}