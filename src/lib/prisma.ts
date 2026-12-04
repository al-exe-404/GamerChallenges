import { PrismaClient } from "@/generated/prisma/client"; // client généré dans src/generated
import { PrismaPg } from "@prisma/adapter-pg";

// Prisma 7 parle à PostgreSQL à travers un « adaptateur » (ici le pilote pg)
function createPrismaClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({ adapter });
}

// En développement, Next.js recharge les modules à chaque modification :
// on range l'instance sur globalThis pour ne pas ouvrir une nouvelle connexion à chaque fois.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}