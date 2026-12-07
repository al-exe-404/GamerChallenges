// Connexion : vérifie email + mot de passe, puis pose le cookie
import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { loginSchema } from "@/validation/auth.schema";
import { checkCredentials } from "@/services/auth.service";
import { signToken } from "@/lib/jwt";
import { setAuthCookie } from "@/lib/session";

// Un seul message pour tous les échecs : on n'aide pas un pirate à savoir ce qui est faux
const INVALID_CREDENTIALS_MESSAGE = "Email ou mot de passe incorrect.";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(function () {
      return null;
    });

    const result = loginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: INVALID_CREDENTIALS_MESSAGE }, { status: StatusCodes.UNAUTHORIZED });
    }

    const user = await checkCredentials(result.data.email, result.data.password);

    if (!user) {
      return NextResponse.json({ error: INVALID_CREDENTIALS_MESSAGE }, { status: StatusCodes.UNAUTHORIZED });
    }

    const token = await signToken({ userId: user.id, role: user.role });

    const response = NextResponse.json({ user: user }, { status: StatusCodes.OK });
    setAuthCookie(response, token);
    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Une erreur est survenue, réessaie plus tard." },
      { status: StatusCodes.INTERNAL_SERVER_ERROR }
    );
  }
}