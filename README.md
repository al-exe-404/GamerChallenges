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
- **Prisma 7**
- **PostgreSQL 17**
- **Docker Compose** — base de données en local
- **Zod** — validation
- **argon2** — mots de passe
- **JWT** en cookie `httpOnly`
- **API RAWG** — données des jeux vidéo

## Prérequis

- Node.js 22 ou 24 (LTS)
- Docker Desktop (lancé)
- Une clé API RAWG personnelle : [RAWG API](https://rawg.io/apidocs)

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

Copier le fichier modèle :

```bash
cp .env.example .env
```

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env
```

Renseigner les variables nécessaires dans `.env`, notamment `RAWG_API_KEY`.

### 4. Démarrer PostgreSQL

```bash
docker compose up -d
```

### 5. Préparer la base de données

```bash
npx prisma migrate dev
npx prisma generate
npx prisma db seed
```

### 6. Lancer l'application

```bash
npm run dev
```

L'application sera accessible sur :

http://localhost:3000

## Configuration du JWT_SECRET

Chaque membre de l'équipe doit générer son propre secret JWT.

Pour générer une clé aléatoire de 32 octets (64 caractères hexadécimaux), exécuter cette commande dans le terminal :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copier le résultat dans son fichier `.env` :

```env
JWT_SECRET="votre-cle-generee"
```

Cette opération est à effectuer une seule fois par environnement local.

**Important :**
- Chaque développeur possède son propre JWT_SECRET.
- Ne jamais partager ou publier son secret.
- Le fichier `.env` ne doit jamais être envoyé sur GitHub.
- Seul le fichier `.env.example` est versionné.


## Commandes utiles

| Commande | Rôle |
|---|---|
| `npm run dev` | Lancer le site en développement |
| `npm run build` | Construire la version de production |
| `npm run lint` | Vérifier le code avec ESLint |
| `docker compose up -d` | Démarrer la base de données |
| `docker compose down` | Arrêter la base de données |
| `npx prisma studio` | Voir et modifier le contenu de la base |
| `npx prisma migrate dev --name <nom>` | Créer une migration après une modification du schéma |

## API RAWG

GamerChallenges utilise l'API RAWG pour récupérer les données des jeux vidéo.

Documentation : [RAWG Video Games Database API](https://rawg.io/apidocs)

Chaque développeur doit obtenir sa propre clé API et la renseigner dans son fichier `.env` via la variable `RAWG_API_KEY`.

## Structure du projet

```text
prisma/
├── schema.prisma       # Schéma de données
├── migrations/         # Historique des migrations
└── seed.*              # Données de test

src/
├── app/                # Pages et routes API (app/api/...)
├── components/         # Composants React réutilisables
├── services/           # Logique métier et accès aux données
├── validation/         # Schémas Zod
└── lib/                # Outils communs (Prisma, auth, JWT, RAWG, YouTube)
```

## Conventions de l'équipe

### Branches

- `main` : version stable, mise à jour en fin de sprint uniquement (PR depuis `dev`).
- `dev` : branche d'intégration, base de toutes les branches de tâche.
- `feature/<n° issue>-<sujet>` : une branche par issue (ex. `feature/3-prisma-schema`).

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
- Chaque PR doit être relue et fusionnée par un autre membre, jamais par son auteur.
- Aucun push direct sur `main` ni sur `dev`.

### Code

- Prisma est utilisé dans `src/services/` pour les accès aux données. Le client Prisma est initialisé dans `src/lib/`.
- Utiliser le mot-clé `function` plutôt que les fonctions fléchées.
- Rédiger les commentaires en français.
- Ne jamais ajouter de secret au dépôt : le fichier `.env` est ignoré par Git ; seul `.env.example` est versionné.
