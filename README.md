# 🎮 GamerChallenges

**GamerChallenges** est une application web communautaire dédiée aux défis de jeux vidéo. Elle permet aux joueurs de proposer des challenges sur leurs jeux préférés, de relever ceux des autres membres en partageant leurs performances et de voter pour les défis et participations qu'ils apprécient.

L'objectif est de réunir les joueurs autour d'une communauté dynamique, compétitive et accessible à tous les niveaux.

---

## 📋 Sommaire

- [Présentation du projet](#-présentation-du-projet)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Architecture du projet](#-architecture-du-projet)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Lancement en développement](#-lancement-en-développement)
- [Lancement en production avec Docker](#-lancement-en-production-avec-docker)
- [Commandes utiles](#-commandes-utiles)
- [Structure du projet](#-structure-du-projet)
- [Conventions de développement](#-conventions-de-développement)
- [Équipe](#-équipe)

---

## 🎯 Présentation du projet

Les défis entre joueurs sont souvent dispersés sur différentes plateformes, ce qui rend leur recherche et le partage des performances difficiles.

GamerChallenges centralise ces défis sur une seule plateforme.

Chaque membre peut :

- Découvrir des défis proposés par la communauté.
- Proposer ses propres défis sur différents jeux vidéo.
- Participer aux défis en partageant une vidéo de sa performance.
- Voter pour les défis et les participations.
- Consulter un classement des joueurs.

Le projet est réalisé en équipe de trois dans le cadre de la formation **Concepteur Développeur d'Applications (CDA)**.

## 🚀 Fonctionnalités

### Fonctionnalités principales (MVP)

| Fonctionnalité          | Description                                                        |
| ----------------------- | ------------------------------------------------------------------ |
| Accueil                 | Présentation de la plateforme et découverte des défis.             |
| Inscription             | Création d'un compte utilisateur.                                  |
| Connexion / Déconnexion | Authentification sécurisée des membres.                            |
| Liste des défis         | Consultation des défis disponibles.                                |
| Proposition d'un défi   | Création d'un défi associé à un jeu vidéo.                         |
| Détail d'un défi        | Description, règles, auteur, jeu et participations.                |
| Votes                   | Vote pour les défis et les participations.                         |
| Participations          | Partage d'une vidéo YouTube pour prouver la réalisation d'un défi. |
| Classement              | Mise en avant des joueurs les plus actifs et les plus appréciés.   |

### Pages complémentaires

- Mentions légales
- Conditions générales d'utilisation (CGU)
- Politique de confidentialité
- Page 404
- Gestion du compte et des données personnelles

### Évolutions envisagées

Les fonctionnalités suivantes pourront être développées après la réalisation du MVP :

- Commentaires sur les participations.
- Filtres de recherche.
- Badges et système de récompenses.
- Notifications.
- Abonnements aux joueurs ou aux jeux.
- Messagerie interne.
- Modération.
- Profils publics et statistiques.
- Groupes et clans.

---

## 🛠️ Technologies utilisées

| Technologie    | Utilisation                                                |
| -------------- | ---------------------------------------------------------- |
| Next.js 16     | Framework React, front-end et back-end.                    |
| React 19       | Construction des interfaces utilisateur.                   |
| TypeScript     | Typage statique du projet.                                 |
| CSS Modules    | Styles des composants et des pages.                        |
| Node.js 22     | Environnement d'exécution.                                 |
| Prisma 7       | ORM et gestion des données.                                |
| PostgreSQL 17  | Base de données relationnelle.                             |
| Zod            | Validation des données entrantes.                          |
| Argon2         | Hachage des mots de passe.                                 |
| JWT            | Authentification par cookie httpOnly.                      |
| RAWG API       | Recherche et récupération des informations des jeux vidéo. |
| YouTube        | Hébergement externe des vidéos de participation.           |
| Docker Compose | Conteneurisation et orchestration des services.            |
| Git / GitHub   | Versionnement et collaboration.                            |

---

## 🏗️ Architecture du projet

L'application repose sur une architecture **Next.js Full Stack**.

Le front-end et l'API REST sont regroupés dans un seul projet Next.js.

L'organisation des responsabilités est la suivante :

- **Pages et composants** : affichage et interactions utilisateur.
- **Route Handlers** : réception des requêtes HTTP et gestion des réponses de l'API.
- **Services** : logique métier et accès aux données.
- **Prisma** : communication avec la base PostgreSQL.

Les données sont stockées dans PostgreSQL. Les jeux vidéo sont récupérés depuis RAWG et enregistrés en base de données afin de pouvoir être réutilisés.

L'authentification repose sur un JWT stocké dans un cookie httpOnly. Les mots de passe sont hachés avec Argon2.

Les vidéos des participations sont hébergées sur YouTube : l'application conserve uniquement les informations nécessaires à leur intégration.

---

## 📦 Prérequis

Avant de commencer, installer :

- Node.js 22 ou supérieur.
- npm.
- Docker.
- Docker Compose.
- Git.
- Une clé API RAWG.

## ⚙️ Installation

### 1. Cloner le dépôt

```bash
git clone git@github.com:O-clock-Lisbonne/projet-gamer-challenges.git
cd projet-gamer-challenges
```

### 2. Installer les dépendances

```bash
npm ci
```

### 3. Configurer les variables d'environnement

Créer le fichier `.env` à partir du fichier d'exemple :

```bash
cp .env.example .env
```

Renseigner les variables nécessaires :

```env
DATABASE_URL="postgresql://..."
JWT_SECRET="votre-secret-jwt"
RAWG_API_KEY="votre-cle-rawg"
```

**Important :**

- Remplacer les valeurs d'exemple par les bonnes valeurs.
- La clé RAWG est fournie par l'équipe.
- Le secret JWT doit être une chaîne suffisamment longue et aléatoire.
- Le fichier `.env` contient des informations sensibles et ne doit jamais être envoyé sur GitHub.

---

### 4. Générer le secret JWT

Chaque membre de l'équipe doit générer son propre secret JWT.

Pour générer une clé aléatoire de 32 octets (64 caractères hexadécimaux), exécuter cette commande dans le terminal :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copier la valeur générée dans son fichier `.env` :

```env
JWT_SECRET="votre-cle-generee"
```

Cette opération est à effectuer une seule fois par environnement local.

**Important :**

- Chaque développeur possède son propre `JWT_SECRET`.
- Ne jamais partager ou publier son secret.
- Ne jamais utiliser le secret d'un autre développeur.
- Le fichier `.env` ne doit jamais être envoyé sur GitHub.
- Seul le fichier `.env.example` est versionné.

---

## 💻 Lancement en développement

En développement, PostgreSQL fonctionne dans Docker tandis que Next.js est lancé directement avec npm.

### 1. Démarrer la base de données

```bash
docker compose up -d
```

Vérifier que le conteneur PostgreSQL est démarré :

```bash
docker compose ps
```

### 2. Appliquer les migrations Prisma

```bash
npx prisma migrate dev
```

### 3. Générer le client Prisma

```bash
npx prisma generate
```

### 4. Charger les données de test (si nécessaire)

```bash
npx prisma db seed
```

### 5. Démarrer l'application

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:3000

---

## 🐳 Lancement en production avec Docker

Le projet dispose d'un Dockerfile multi-stage permettant de construire une image optimisée pour la production.

Docker Compose utilise un profil spécifique nommé `production` pour démarrer à la fois l'application Next.js et la base de données PostgreSQL.

### 1. Construire l'image de production

```bash
docker compose --profile production build app
```

Cette commande construit l'image Docker de l'application à partir du Dockerfile.

### 2. Démarrer les conteneurs

```bash
docker compose --profile production up -d
```

Docker Compose démarre :

- Le conteneur PostgreSQL.
- Le conteneur de l'application Next.js.

Le service applicatif attend que la base de données soit prête avant de démarrer.

Le démarrage de l'application exécute également les migrations Prisma en attente avec `prisma migrate deploy`.

### 3. Vérifier l'état des conteneurs

```bash
docker compose --profile production ps
```

Les conteneurs doivent être démarrés. Le conteneur PostgreSQL doit apparaître comme `healthy`.

### 4. Consulter les logs

Pour consulter les logs de l'application :

```bash
docker compose --profile production logs -f app
```

Pour consulter les logs de la base de données :

```bash
docker compose logs -f db
```

### 5. Accéder à l'application

Une fois les conteneurs démarrés, l'application est accessible à l'adresse :

http://localhost:3000

### 6. Arrêter les conteneurs

```bash
docker compose --profile production down
```

Les données PostgreSQL sont conservées dans le volume Docker `db-data`.

**Attention :** ne pas utiliser `docker compose down -v` sauf si l'on souhaite supprimer également les volumes et les données de la base.

---

## 🌐 Déploiement en ligne

GamerChallenges est déployé sur Render avec une base de données PostgreSQL hébergée sur Neon.

### Hébergement

- **Application :** Render
- **Base de données :** Neon PostgreSQL
- **Conteneurisation :** Docker
- **Framework :** Next.js 16

### URL de l'application

https://gamerchallenges.onrender.com

### Variables d'environnement de production

Les variables suivantes sont configurées dans les paramètres du service Render :

| Variable       | Description                               |
| -------------- | ----------------------------------------- |
| `DATABASE_URL` | URL de connexion PostgreSQL Neon          |
| `JWT_SECRET`   | Secret utilisé pour signer les JWT        |
| `RAWG_API_KEY` | Clé API permettant de rechercher les jeux |
| `NODE_ENV`     | Environnement d'exécution                 |

Les valeurs réelles sont confidentielles et ne doivent jamais être ajoutées au dépôt Git.

### Base de données Neon

La base PostgreSQL de production est hébergée séparément de la base locale de développement.

La connexion utilise une chaîne de connexion fournie par Neon. La connexion poolée peut être utilisée pour les connexions de l'application.

### Déploiement

Le service Render est configuré pour :

1. Récupérer le code depuis le dépôt GitHub.
2. Construire l'image Docker à partir du Dockerfile.
3. Démarrer l'application Next.js.
4. Appliquer les migrations Prisma avec `prisma migrate deploy`.
5. Démarrer le serveur de production.

Les migrations sont versionnées dans le dossier `prisma/migrations`.

Aucun seed de données de test n'est exécuté automatiquement en production.

### Vérifications après déploiement

Après chaque déploiement, vérifier :

- Que le service Render est indiqué comme `Live`.
- Que les migrations Prisma ont été appliquées.
- Que la page d'accueil est accessible.
- Que l'inscription et la connexion fonctionnent.
- Que la création et la consultation des défis fonctionnent.
- Que les données sont correctement enregistrées dans Neon.

**Remarque :** l'offre gratuite de Render met les instances en veille après une période d'inactivité. La première requête suivant cette veille peut donc être retardée.

## 🧰 Commandes utiles

| Commande                    | Description                                         |
| --------------------------- | --------------------------------------------------- |
| `npm run dev`               | Démarre Next.js en développement.                   |
| `npm run build`             | Construit l'application Next.js.                    |
| `npm run start`             | Démarre l'application compilée hors Docker.         |
| `npm run lint`              | Vérifie le code avec ESLint.                        |
| `npx tsc --noEmit`          | Vérifie les types TypeScript.                       |
| `npx prisma generate`       | Génère le client Prisma.                            |
| `npx prisma migrate dev`    | Crée et applique les migrations en développement.   |
| `npx prisma migrate deploy` | Applique les migrations en production.              |
| `npx prisma db seed`        | Insère les données de test.                         |
| `npx prisma studio`         | Ouvre l'interface de gestion de la base de données. |

### Commandes Docker

| Commande                                          | Description                                     |
| ------------------------------------------------- | ----------------------------------------------- |
| `docker compose up -d`                            | Démarre la base de données en développement.    |
| `docker compose ps`                               | Affiche l'état des conteneurs.                  |
| `docker compose --profile production build app`   | Construit l'image de production.                |
| `docker compose --profile production up -d`       | Démarre l'application et la base en production. |
| `docker compose --profile production logs -f app` | Affiche les logs de l'application.              |
| `docker compose --profile production down`        | Arrête les conteneurs de production.            |

---

## 📁 Structure du projet

```text
projet-gamer-challenges/
│
├── .github/                 # Configuration GitHub
│
├── http/                    # Requêtes HTTP de test
│
├── prisma/                  # Schéma, migrations et configuration des données
│
├── src/
│   ├── app/
│   │   ├── api/             # Route Handlers de l'API REST
│   │   ├── cgu/             # Conditions générales d'utilisation
│   │   ├── confidentialite/ # Politique de confidentialité
│   │   ├── connexion/       # Page de connexion
│   │   ├── defis/           # Pages des défis
│   │   ├── inscription/     # Page d'inscription
│   │   ├── mentions-legales/# Mentions légales
│   │   ├── favicon.ico      # Icône du site
│   │   ├── globals.css      # Styles globaux
│   │   ├── layout.tsx       # Layout principal de l'application
│   │   ├── not-found.tsx    # Page 404
│   │   ├── NotFound.module.css # Styles de la page 404
│   │   └── page.tsx         # Page d'accueil
│   │
│   ├── components/          # Composants réutilisables
│   ├── generated/           # Client Prisma généré
│   ├── lib/                 # Utilitaires et configuration
│   ├── services/            # Logique métier et accès aux données
│   ├── schemas/          # Schémas de validation
│   └── proxy.ts             # Protection et redirection des routes
│
├── .dockerignore            # Fichiers exclus du contexte Docker
├── .env                     # Variables d'environnement locales (non versionné)
├── .env.example             # Exemple de configuration
├── .gitignore               # Fichiers ignorés par Git
├── docker-compose.yml       # Orchestration des conteneurs Docker
├── Dockerfile               # Construction de l'image de production
├── next.config.ts           # Configuration Next.js
├── package.json             # Dépendances et scripts npm
├── package-lock.json        # Verrouillage des versions des dépendances
├── prisma.config.ts         # Configuration Prisma 7
└── README.md                # Documentation du projet
```

**Remarque :** le dossier `.next/` et `node_modules/` ne sont pas représentés, car ils sont générés automatiquement et ne font pas partie du code source à versionner.

---

## 🌿 Conventions de développement

### Branches Git

- `main` : branche stable.
- `dev` : branche d'intégration.
- `feature/<sujet>` : branche dédiée à une fonctionnalité.
- `fix/<sujet>` : branche dédiée à une correction.

### Commits

Les messages de commit sont rédigés en anglais avec un préfixe indiquant le type de modification :

- `feat:` ajout d'une fonctionnalité.
- `fix:` correction d'un bug.
- `docs:` modification de la documentation.
- `refactor:` réorganisation du code.
- `test:` ajout ou modification de tests.
- `chore:` maintenance et configuration.

Exemples :

```bash
git commit -m "feat: add game search"
git commit -m "fix: handle missing game cover"
git commit -m "docs: update README"
```

### Pull Requests

- Les Pull Requests sont ouvertes vers la branche `dev`.
- Chaque Pull Request doit être relue par un autre membre de l'équipe.
- L'auteur d'une Pull Request ne fusionne pas lui-même sa PR.
- Les fonctionnalités sont développées sur des branches dédiées.

### Nommage

- **Langue des noms :** les dossiers de pages dans `src/app` sont en **français**, car leur nom devient l'URL visible par les visiteurs (`/defis`, `/connexion`, `/mentions-legales`). Tout le reste du code, front comme back (composants, fichiers CSS, routes d'API, services, base de données), est en **anglais**.
- **Dossiers et suffixes :** un dossier porte le nom du suffixe de ses fichiers, au pluriel : `services/` contient des `*.service.ts`, `schemas/` contient des `*.schema.ts`.
- **Composants :** un dossier par composant dans `src/components`, en PascalCase, avec son fichier CSS du même nom (`ChallengeCard/ChallengeCard.tsx` et `ChallengeCard.module.css`).

### Conventions de code

- Utiliser `function` plutôt que les fonctions fléchées pour les déclarations de fonctions.
- Rédiger les commentaires en français.
- Centraliser les accès Prisma dans `src/services/`.
- Valider les données entrantes avec Zod (schémas dans src/schemas/).
- Ne jamais exposer les clés API ou les secrets côté client.

---

## 👥 Équipe

Projet réalisé dans le cadre de la formation **Concepteur Développeur d'Applications (CDA)**.

| Membre    | Rôle                           |
| --------- | ------------------------------ |
| Laureen   | Product Owner · Lead dev front |
| Alexandre | Scrum Master · Lead dev back   |
| Arnaud    | Lead dev Git · DevOps          |

---

## 📄 Licence

Projet pédagogique réalisé dans le cadre de la formation CDA.
