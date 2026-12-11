// Inscription : valide les données, crée le compte, connecte directement l'utilisateur
// (cookie de session : effacé à la fermeture du navigateur, l'utilisateur n'a pas coché "Rester connecté")
import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { Prisma } from "@/generated/prisma/client";
import { registerSchema } from "@/validation/auth.schema";
import { isPseudoTaken, isEmailTaken, createUser } from "@/services/auth.service";
import { signToken } from "@/lib/jwt";
import { setAuthCookie } from "@/lib/session";

const PSEUDO_TAKEN_MESSAGE = "Ce pseudo est déjà pris.";
// Message neutre : on oriente vers la connexion sans confirmer que l'email est inscrit
const EMAIL_TAKEN_MESSAGE = "Impossible de créer un compte avec cet email. Si tu as déjà un compte, connecte-toi.";

// Le nom de la fonction exportée = la méthode HTTP acceptée
export async function POST(request: Request) {
  try {
    // Si le corps n'est pas du JSON valide, on obtient null (et Zod refusera)
    const body = await request.json().catch(function () {
      return null;
    });

    // safeParse : ne plante pas, renvoie { success, data } ou { success, error }
    const result = registerSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Certaines informations ne sont pas valides.",
          // Liste champ par champ, pour afficher chaque message sous le bon champ du formulaire
          details: result.error.issues.map(function (issue) {
            return { field: issue.path.join("."), message: issue.message };
          }),
        },
        { status: StatusCodes.BAD_REQUEST }
      );
    }

    const data = result.data;

    // details avec le nom du champ : même format que les erreurs Zod, pour le front
    if (await isPseudoTaken(data.pseudo)) {
      return NextResponse.json(
        { error: PSEUDO_TAKEN_MESSAGE, details: [{ field: "pseudo", message: PSEUDO_TAKEN_MESSAGE }] },
        { status: StatusCodes.CONFLICT }
      );
    }

    if (await isEmailTaken(data.email)) {
      return NextResponse.json(
        { error: EMAIL_TAKEN_MESSAGE, details: [{ field: "email", message: EMAIL_TAKEN_MESSAGE }] },
        { status: StatusCodes.CONFLICT }
      );
    }

    const user = await createUser(data);
    const token = await signToken({ userId: user.id, role: user.role });

    const response = NextResponse.json({ user: user }, { status: StatusCodes.CREATED });
    // false = cookie de session : l'utilisateur pourra cocher "Rester connecté" à sa prochaine connexion
    setAuthCookie(response, token, false);
    return response;
  } catch (error) {
    // P2002 = contrainte unique violée (cas rare : deux inscriptions identiques au même instant)
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json(
        { error: "Ce pseudo ou cet email est déjà utilisé." },
        { status: StatusCodes.CONFLICT }
      );
    }

    console.error(error); // le détail reste dans le terminal du serveur
    return NextResponse.json(
      { error: "Une erreur est survenue, réessaie plus tard." },
      { status: StatusCodes.INTERNAL_SERVER_ERROR }
    );
  }
}