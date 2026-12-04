# GamerChallenges

Plateforme communautaire de défis vidéoludiques : les joueurs proposent des défis, les relèvent en postant une vidéo YouTube, votent pour les meilleures participations et grimpent au classement.

Projet de fin de formation CDA — O'Clock (promo Lisbonne).

## Équipe

| Membre | Rôles |
|---|---|
| Laureen | Product Owner · Lead dev front |
| Alexandre | Scrum Master · Lead dev back |
| Arnaud | Lead dev Git · DevOps |

## Technologies

- **Next.js 16** — App Router, full stack (pages et API REST)
- **TypeScript**
- **Prisma 7** — ORM et gestion de la base de données
- **PostgreSQL 17** — base de données relationnelle
- **Docker Compose** — environnement local de base de données
- **Zod** — validation des données
- **argon2** — hachage des mots de passe
- **JWT** — authentification avec cookie `httpOnly`
- **API RAWG** — récupération des données des jeux vidéo

## Prérequis

Avant de commencer, installer les outils suivants :

- Node.js 22 ou 24 (LTS)
- Docker Desktop (installé et lancé)
- Git
- La clé API RAWG de l'équipe (à demander en message privé, jamais dans le dépôt).

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/O-clock-Lisbonne/projet-gamer-challenges.git
cd projet-gamer-challenges
git switch dev
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Copier le fichier modèle `.env.example` pour créer son propre fichier `.env`.

Sous Linux / macOS :

```bash
cp .env.example .env
```

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env
```

Renseigner les variables dans le fichier `.env` :

- `DATABASE_URL` : URL de connexion à PostgreSQL sur le port 5433.
- `JWT_SECRET` : générer sa propre clé (voir la section Configuration du JWT_SECRET).
- `RAWG_API_KEY` : clé API commune à l'équipe, à demander en message privé.

Exemple de configuration :

```env
DATABASE_URL="postgresql://gamer:gamer@localhost:5433/gamerchallenges"
JWT_SECRET="votre-cle-generee"
RAWG_API_KEY="votre-cle-rawg"
```

**Important :** le fichier `.env` contient des informations personnelles et sensibles. Il ne doit jamais être envoyé sur GitHub. Seul `.env.example` est versionné.

### 4. Démarrer PostgreSQL avec Docker

Lancer le conteneur PostgreSQL :

```bash
docker compose up -d
```

Vérifier son état :

```bash
docker compose ps
```

Attendre que le conteneur PostgreSQL affiche l'état `healthy` avant de continuer.

La base de données utilise PostgreSQL 17 et le port local 5433.

### 5. Préparer la base de données

Appliquer les migrations :

```bash
npx prisma migrate dev
```

Générer le client Prisma :

```bash
npx prisma generate
```

Insérer les données de test :

```bash
npx prisma db seed
```

### Comptes de test

Les comptes suivants sont créés par le seed (développement uniquement) :

| Pseudo | Email | Rôle |
|---|---|---|
| al-exe-404 | alex@gamerchallenges.test | admin |
| ArnaudB | arnaud@gamerchallenges.test | member |
| Laulau | laureen@gamerchallenges.test | member |

**Mot de passe commun :** `Motdepasse123!`

Ces comptes sont réservés au développement local.

### 6. Configuration du JWT_SECRET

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

### 7. Lancer l'application

Démarrer le serveur de développement :

```bash
npm run dev
```

L'application sera accessible à l'adresse suivante :

http://localhost:3000

## Après un `git pull`

Après avoir récupéré les modifications du projet, exécuter les commandes suivantes :

```bash
npm install
npx prisma migrate dev
npx prisma generate
```

- `npm install` : installe les éventuelles nouvelles dépendances.
- `npx prisma migrate dev` : applique les nouvelles migrations.
- `npx prisma generate` : régénère le client Prisma.

Cela permet de synchroniser son environnement local avec les dernières modifications du projet.

## Commandes utiles

| Commande | Rôle |
|---|---|
| `npm run dev` | Lancer le site en développement |
| `npm run build` | Construire la version de production |
| `npm run lint` | Vérifier le code avec ESLint |
| `docker compose up -d` | Démarrer la base de données |
| `docker compose down` | Arrêter les conteneurs |
| `docker compose ps` | Vérifier l'état des conteneurs |
| `npx prisma studio` | Voir et modifier le contenu de la base |
| `npx prisma migrate dev` | Appliquer les migrations en développement |
| `npx prisma migrate dev --name <nom>` | Créer une migration après une modification du schéma |
| `npx prisma generate` | Régénérer le client Prisma |
| `npx prisma db seed` | Insérer les données de test |
| `npx prisma migrate reset` | Vider la base et rejouer les migrations (⚠️ efface toutes les données) |

## API RAWG

GamerChallenges utilise l'API RAWG pour récupérer les données des jeux vidéo.

Documentation officielle : [RAWG Video Games Database API](https://rawg.io/apidocs)

L'équipe partage une seule clé API RAWG, transmise en message privé.

Chaque développeur doit renseigner cette clé dans son propre fichier `.env` via la variable `RAWG_API_KEY`.

La clé API ne doit jamais être publiée dans le dépôt GitHub.

## Structure du projet

```text
projet-gamer-challenges/
│
├── prisma/
│   ├── schema.prisma       # Schéma de données
│   ├── migrations/         # Historique des migrations
│   └── seed.ts             # Données de test
│
├── src/
│   ├── app/                # Pages et routes API (app/api/...)
│   ├── components/         # Composants React réutilisables
│   ├── services/           # Logique métier et accès aux données
│   ├── validation/         # Schémas de validation Zod
│   └── lib/                # Outils communs (Prisma, auth, JWT, RAWG, YouTube)
│
├── .github/                # Configuration GitHub et modèles de PR
├── .env.example            # Modèle des variables d'environnement
├── .gitignore              # Fichiers ignorés par Git
├── docker-compose.yml      # Configuration Docker PostgreSQL
├── prisma.config.ts        # Configuration Prisma 7
├── package.json            # Dépendances et scripts npm
├── package-lock.json       # Verrouillage des dépendances
├── next.config.ts          # Configuration Next.js
├── tsconfig.json           # Configuration TypeScript
└── README.md               # Documentation du projet
```

## Conventions de l'équipe

### Branches

- `main` : branche stable, mise à jour en fin de sprint uniquement (PR depuis `dev`).
- `dev` : branche d'intégration, base de toutes les branches de tâche.
- `feature/<n° issue>-<sujet>` : une branche par issue (exemple : `feature/3-prisma-schema`).

### Commits

Les messages de commit sont rédigés en anglais, au format `type: message`, à l'impératif.

Types utilisés :

- `feat:` nouvelle fonctionnalité
- `fix:` correction
- `docs:` documentation
- `chore:` configuration

Exemple :

```text
feat: add challenge list page
```

### Pull Requests

- Toujours créer les Pull Requests vers `dev` (vérifier la branche de destination avant de créer la PR).
- Indiquer `Closes #<n°>` dans la description lorsqu'une issue doit être fermée.
- Chaque PR doit être relue et fusionnée par un autre membre de l'équipe, jamais par son auteur.
- Aucun push direct sur `main` ni sur `dev`.
- La branche `main` est mise à jour depuis `dev` à la fin de chaque sprint.

### Conventions de code

- Prisma est utilisé dans `src/services/` pour les accès aux données.
- Le client Prisma est initialisé dans `src/lib/`.
- Utiliser le mot-clé `function` plutôt que les fonctions fléchées.
- Rédiger les commentaires en français.
- Ne jamais ajouter de secret au dépôt : le fichier `.env` est ignoré par Git ; seul `.env.example` est versionné.

---

**Bon développement sur GamerChallenges !**
