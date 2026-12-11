// Limite de tentatives : compte les échecs (par IP, par compte…) et bloque au-delà d'une limite
// Les compteurs sont gardés en mémoire : ils sont perdus au redémarrage du serveur.
// Suffisant avec un seul serveur ; avec plusieurs, il faudrait un stockage partagé comme Redis.
import "server-only";

// Durée de vie d'un compteur : 15 minutes, en millisecondes (Date.now() compte en millisecondes)
const BLOCK_DURATION_MS = 15 * 60 * 1000;

// Au-delà de ce nombre de compteurs, on supprime ceux qui ont expiré (évite que la mémoire grossisse sans fin)
const MAX_STORED_COUNTERS = 10000;

// Un compteur : combien d'échecs, et à quelle heure il expire
type FailureCounter = {
  failures: number;
  expiresAt: number; // heure d'expiration, en millisecondes
};

// Tous les compteurs, rangés par clé (ex. "login-ip:1.2.3.4" → { failures: 3, expiresAt: ... })
// Map = comme un objet { clé: valeur }, mais pensé pour ajouter et supprimer des clés souvent :
// .set(clé, valeur) ajoute, .get(clé) lit, .delete(clé) supprime, .size donne le nombre de clés
const failureCounters = new Map<string, FailureCounter>();

// Renvoie le compteur d'une clé s'il est encore valide, sinon null
// (un compteur expiré est supprimé au passage)
function getValidCounter(key: string) {
  const counter = failureCounters.get(key);

  if (!counter) {
    return null;
  }

  if (Date.now() >= counter.expiresAt) {
    failureCounters.delete(key);
    return null;
  }

  return counter;
}

// Supprime tous les compteurs expirés
function removeExpiredCounters() {
  const now = Date.now();

  // À chaque tour : key = la clé, counter = son compteur
  for (const [key, counter] of failureCounters) {
    if (now >= counter.expiresAt) {
      failureCounters.delete(key);
    }
  }
}

// Combien de secondes faut-il attendre ? 0 = pas bloqué
export function getWaitingSeconds(key: string, maxFailures: number) {
  const counter = getValidCounter(key);

  if (!counter || counter.failures < maxFailures) {
    return 0;
  }

  // Math.ceil arrondit au-dessus : 0,2 seconde restante → 1 seconde
  return Math.ceil((counter.expiresAt - Date.now()) / 1000);
}

// Ajoute un échec (le premier échec fixe l'heure d'expiration, les suivants ne la repoussent pas)
export function addFailure(key: string) {
  if (failureCounters.size > MAX_STORED_COUNTERS) {
    removeExpiredCounters();
  }

  const counter = getValidCounter(key);

  if (counter) {
    counter.failures++;
    return;
  }

  failureCounters.set(key, { failures: 1, expiresAt: Date.now() + BLOCK_DURATION_MS });
}

// Efface les échecs d'une clé (après une connexion réussie)
export function clearFailures(key: string) {
  failureCounters.delete(key);
}

// Adresse IP du visiteur
// En production, la requête passe par des proxies : le serveur ne voit pas directement le visiteur.
// 1. "true-client-ip" : ajouté par Cloudflare, placé devant Render. Le visiteur ne peut pas le falsifier.
// 2. "x-forwarded-for" ("ip-visiteur, ip-proxy1, ...") : en secours, mais FALSIFIABLE sur Render
//    (le proxy de Render ajoute son IP à la liste sans effacer ce que le visiteur a envoyé).
// 3. En local, aucun des deux n'existe : toutes les requêtes partagent la clé "unknown".
export function getVisitorIp(request: Request) {
  const trueClientIp = request.headers.get("true-client-ip");

  if (trueClientIp) {
    return trueClientIp.trim();
  }

  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return "unknown";
}