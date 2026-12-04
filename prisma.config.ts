import "dotenv/config"; // Prisma 7 ne charge plus le fichier .env tout seul
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts", // commande lancée par `npx prisma db seed`
  },
  datasource: {
    url: env("DATABASE_URL"), // l'adresse de la base n'est plus dans schema.prisma
  },
});