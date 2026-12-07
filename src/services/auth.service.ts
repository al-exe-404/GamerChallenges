// Logique métier de l'authentification : seul fichier de l'auth qui parle à la base (Prisma)
import "server-only";
import * as argon2 from "argon2";
import { prisma } from "@/lib/prisma";
import type { RegisterInput } from "@/validation/auth.schema";

// Champs qu'on accepte de renvoyer au front : jamais le passwordHash
const publicUserFields = {
    id: true,
    pseudo: true,
    email: true,
    role: true,
    avatarUrl: true,
    createdAt: true,
} as const;

// Le pseudo est public (affiché sur le site) : on peut dire clairement qu'il est pris
export async function isPseudoTaken(pseudo: string) {
    const user = await prisma.user.findFirst({
        // mode "insensitive" : "Laulau" et "laulau" sont considérés comme le même pseudo (évite les usurpations)
        where: { pseudo: { equals: pseudo, mode: "insensitive"} },
        select: { id: true },
    });

    return user !== null;
}

export async function isEmailTaken(email: string) {
    const user = await prisma.user.findUnique({
        where: { email: email },
        select: { id: true }
    });

    return user !== null;
}

export async function createUser(data: RegisterInput) {
  const passwordHash = await argon2.hash(data.password);

  const user = await prisma.user.create({
    data: {
      pseudo: data.pseudo,
      email: data.email,
      passwordHash: passwordHash,
      termsAcceptedAt: new Date(), // preuve RGPD : date d'acceptation des CGU
      // pas de "role" ici : la base met "member" par défaut, le formulaire ne peut pas le choisir
    },
    select: publicUserFields,
  });

  return user;
}

// Faux hash utilisé quand l'email n'existe pas : on vérifie quand même un mot de passe,
// pour que la réponse prenne autant de temps qu'avec un vrai compte (sinon le chrono trahirait l'email)
let dummyHash: string | null = null;

async function getDummyHash() {
  if (dummyHash === null) {
    dummyHash = await argon2.hash("mot-de-passe-factice-pour-egaliser-le-temps");
  }
  return dummyHash;
}

// Renvoie l'utilisateur si email + mot de passe sont bons, sinon null (sans dire lequel est faux)
export async function checkCredentials(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email: email } });

  if (!user) {
    await argon2.verify(await getDummyHash(), password);
    return null;
  }

  const isPasswordValid = await argon2.verify(user.passwordHash, password);

  if (!isPasswordValid) {
    return null;
  }

  // On reconstruit un objet sans le passwordHash avant de le renvoyer
  return {
    id: user.id,
    pseudo: user.pseudo,
    email: user.email,
    role: user.role,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
  };
}

export async function getPublicUserById(id: number) {
  return prisma.user.findUnique({
    where: { id: id },
    select: publicUserFields,
  });
}
