import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Crée le client Prisma avec la connexion adaptée à l'environnement.
function createPrismaClient() {
  // En production, on privilégie la connexion Neon avec pooler.
  // En local, on conserve DATABASE_URL.
  const connectionString =
    process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("La variable DATABASE_URL est manquante.");
  }

  const adapter = new PrismaPg({ connectionString });

  return new PrismaClient({ adapter });
}

// En développement, Next.js recharge les modules à chaque modification.
// On conserve donc une instance globale pour éviter de multiplier les connexions.
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
