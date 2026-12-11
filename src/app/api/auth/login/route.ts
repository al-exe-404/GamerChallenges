// POST /api/auth/login : connexion d'un membre
// 1. Trop d'échecs récents (IP ou compte) → 429, sans même vérifier le mot de passe
// 2. Données invalides ou mauvais identifiants → 401 (un seul message, et l'échec est compté)
// 3. Connexion réussie → 200 + cookie de session (gardé ou non selon "Rester connecté"),
//    et les échecs du compte sont effacés
import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { loginSchema } from "@/validation/auth.schema";
import { checkCredentials } from "@/services/auth.service";
import { signToken } from "@/lib/jwt";
import { setAuthCookie } from "@/lib/session";
import { addFailure, clearFailures, getVisitorIp, getWaitingSeconds } from "@/lib/rate-limit";

// Un seul message pour tous les échecs : on n'aide pas un pirate à savoir ce qui est faux
const INVALID_CREDENTIALS_MESSAGE = "Email ou mot de passe incorrect.";

// 5 échecs sur un même compte depuis une même IP (force brute sur un compte)
const MAX_FAILURES_PER_ACCOUNT = 5;
// 20 échecs depuis une même IP, tous comptes confondus (un robot qui essaie plein de comptes)
const MAX_FAILURES_PER_IP = 20;

// Les deux clés du carnet des échecs pour une tentative de connexion
type LoginKeys = {
  ipKey: string; // échecs de cette IP, tous comptes confondus
  accountKey: string; // échecs de ce compte depuis cette IP
};

// ─────────────────────────────────────────────
// Petites fonctions utilisées par la route
// ─────────────────────────────────────────────

// Lit et valide le JSON envoyé : renvoie { email, password, rememberMe }, ou null si les données sont invalides
async function readLoginData(request: Request) {
  const body = await request.json().catch(function () {
    return null;
  });

  const result = loginSchema.safeParse(body);

  if (!result.success) {
    return null;
  }

  return result.data;
}

// Construit les deux clés du carnet
// Clé IP + email pour le compte : un pirate ne peut pas bloquer le compte de quelqu'un d'autre,
// seulement ses propres tentatives depuis sa propre IP
function getLoginKeys(ip: string, email: string): LoginKeys {
  return {
    ipKey: `login-ip:${ip}`,
    accountKey: `login-account:${ip}:${email.toLowerCase()}`,
  };
}

// Combien de secondes attendre avant de réessayer ? 0 = pas bloqué
// Math.max garde la plus longue des deux attentes (IP ou compte)
function getLoginWaitingSeconds(keys: LoginKeys) {
  const ipWaitingSeconds = getWaitingSeconds(keys.ipKey, MAX_FAILURES_PER_IP);
  const accountWaitingSeconds = getWaitingSeconds(keys.accountKey, MAX_FAILURES_PER_ACCOUNT);

  return Math.max(ipWaitingSeconds, accountWaitingSeconds);
}

// Compte un échec sur les deux compteurs
// (de la même façon que le compte existe ou non : le 429 ne révèle donc pas si un email est inscrit)
function recordLoginFailure(keys: LoginKeys) {
  addFailure(keys.ipKey);
  addFailure(keys.accountKey);
}

// Réponse 401 : données invalides ou mauvais identifiants
function invalidCredentialsResponse() {
  return NextResponse.json({ error: INVALID_CREDENTIALS_MESSAGE }, { status: StatusCodes.UNAUTHORIZED });
}

// Réponse 429 : trop de tentatives
// "Retry-After" est un en-tête standard qui indique combien de secondes attendre
function tooManyAttemptsResponse(waitingSeconds: number) {
  const waitingMinutes = Math.ceil(waitingSeconds / 60);

  return NextResponse.json(
    { error: `Trop de tentatives de connexion. Réessaie dans ${waitingMinutes} minute(s).` },
    { status: StatusCodes.TOO_MANY_REQUESTS, headers: { "Retry-After": String(waitingSeconds) } }
  );
}

// ─────────────────────────────────────────────
// La route
// ─────────────────────────────────────────────

export async function POST(request: Request) {
  try {
    const loginData = await readLoginData(request);

    // Sans données valides, pas d'email : la clé du compte utilise un email vide
    const email = loginData ? loginData.email : "";
    const keys = getLoginKeys(getVisitorIp(request), email);

    // 1. Trop d'échecs récents ? On s'arrête avant argon2 (calcul coûteux pour le serveur)
    const waitingSeconds = getLoginWaitingSeconds(keys);

    if (waitingSeconds > 0) {
      return tooManyAttemptsResponse(waitingSeconds);
    }

    // 2. Données invalides ou mauvais identifiants → échec compté
    if (!loginData) {
      recordLoginFailure(keys);
      return invalidCredentialsResponse();
    }

    const user = await checkCredentials(loginData.email, loginData.password);

    if (!user) {
      recordLoginFailure(keys);
      return invalidCredentialsResponse();
    }

    // 3. Connexion réussie : on efface les échecs du compte, puis on pose le cookie
    clearFailures(keys.accountKey);

    const token = await signToken({ userId: user.id, role: user.role });

    const response = NextResponse.json({ user: user }, { status: StatusCodes.OK });
    // Case "Rester connecté" cochée → cookie gardé ; sinon → effacé à la fermeture du navigateur
    setAuthCookie(response, token, loginData.rememberMe);
    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Une erreur est survenue, réessaie plus tard." },
      { status: StatusCodes.INTERNAL_SERVER_ERROR }
    );
  }
}