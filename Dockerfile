# ============================================================
# ÉTAPE 1 : INSTALLATION DES DÉPENDANCES
# ============================================================

# On utilise Node.js 22 avec Alpine Linux.
# Alpine est une distribution Linux légère qui permet
# de réduire la taille des images Docker.
#
# "AS deps" donne un nom à cette étape pour pouvoir
# réutiliser ses fichiers dans les étapes suivantes.
FROM node:22-alpine AS deps

# Définit le dossier de travail à l'intérieur du conteneur.
# Toutes les commandes suivantes seront exécutées depuis /app.
WORKDIR /app

# Copie uniquement les fichiers nécessaires à l'installation
# des dépendances.
#
# package.json contient la liste des dépendances du projet.
# package-lock.json verrouille leurs versions exactes.
COPY package.json package-lock.json ./

# Installe les dépendances en respectant strictement
# les versions définies dans package-lock.json.
#
# npm ci est préférable à npm install dans un environnement
# de production ou de CI, car il garantit une installation
# reproductible.
RUN npm ci


# ============================================================
# ÉTAPE 2 : GÉNÉRATION PRISMA ET COMPILATION NEXT.JS
# ============================================================

# Nouvelle étape basée sur la même image Node.js.
# Elle servira à préparer et compiler l'application.
FROM node:22-alpine AS builder

WORKDIR /app

# Récupère les dépendances installées à l'étape précédente.
# Cela évite de refaire une installation complète.
COPY --from=deps /app/node_modules ./node_modules

# Copie le reste du code source du projet dans le conteneur.
# Le fichier .dockerignore évite notamment de copier
# node_modules, .next et les fichiers .env.
COPY . .

# Fournit une URL fictive pour la configuration Prisma
# pendant la construction de l'image.
#
# La génération du client Prisma ne nécessite pas
# de connexion réelle à PostgreSQL.
# La vraie DATABASE_URL sera fournie au lancement
# du conteneur en production.
ENV DATABASE_URL="postgresql://gamer:gamer@localhost:5432/gamerchallenges"

# Désactive la télémétrie Next.js pendant le build.
ENV NEXT_TELEMETRY_DISABLED=1

# Génère le client Prisma à partir de schema.prisma.
#
# Le client est généré dans src/generated/prisma,
# conformément à la configuration de Prisma 7.
#
# Cette génération est nécessaire pour que l'application
# puisse utiliser Prisma pendant son exécution.
RUN npx prisma generate

# Compile l'application Next.js pour la production.
#
# Grâce à output: "standalone" dans next.config.ts,
# Next.js prépare un dossier .next/standalone
# contenant le serveur et les dépendances nécessaires.
RUN npm run build


# ============================================================
# ÉTAPE 3 : IMAGE FINALE DE PRODUCTION
# ============================================================

# On repart d'une image Node.js propre.
#
# Contrairement à l'étape builder, cette étape ne contient
# pas tout le code source ni les outils de développement.
# Elle sert uniquement à exécuter l'application.
FROM node:22-alpine AS runner

WORKDIR /app

# Copie toutes les dépendances installées pendant le build,
# notamment le CLI Prisma 7 et ses dépendances.
COPY --from=builder /app/node_modules ./node_modules

# Copie le schéma et les migrations Prisma.
COPY --from=builder /app/prisma ./prisma

# Copie la configuration de Prisma 7.
COPY --from=builder /app/prisma.config.ts ./prisma.config.ts

# Indique à Node.js que l'application fonctionne
# dans un environnement de production.
ENV NODE_ENV=production

# Désactive la télémétrie Next.js.
ENV NEXT_TELEMETRY_DISABLED=1

# Définit le port utilisé par le serveur Next.js.
ENV PORT=3000

# Autorise le serveur à écouter les connexions réseau
# venant de l'extérieur du conteneur.
ENV HOSTNAME="0.0.0.0"

# ------------------------------------------------------------
# SÉCURITÉ : CRÉATION D'UN UTILISATEUR NON-ROOT
# ------------------------------------------------------------

# Crée un groupe système nommé nodejs.
# L'identifiant 1001 est attribué à ce groupe.
RUN addgroup --system --gid 1001 nodejs

# Crée un utilisateur système nommé nextjs.
# Il possède l'identifiant 1001 et appartient au groupe nodejs.
#
# Cet utilisateur n'a pas les privilèges administrateur.
# L'application ne sera donc pas exécutée avec les droits root.
RUN adduser --system --uid 1001 nextjs

# ------------------------------------------------------------
# COPIE DES FICHIERS NÉCESSAIRES À L'APPLICATION
# ------------------------------------------------------------

# Copie des fichiers statiques publics (images, icônes, etc.)
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Copie le résultat standalone généré par Next.js.
#
# --from=builder récupère les fichiers depuis l'étape builder.
# --chown attribue les fichiers à l'utilisateur nextjs
# et au groupe nodejs.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./

# Copie les fichiers statiques de Next.js :
# CSS, JavaScript et autres ressources compilées.
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# ------------------------------------------------------------
# DÉMARRAGE DE L'APPLICATION
# ------------------------------------------------------------

# Indique le port utilisé par le conteneur.
EXPOSE 3000

# Exécute les migrations Prisma avant de démarrer Next.js.
# La commande utilise DATABASE_URL pour accéder à Neon.
# Si les migrations échouent, l'application ne démarre pas.
#
# exec permet au serveur Node.js de recevoir correctement
# les signaux d'arrêt du conteneur.
CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && exec node server.js"]

