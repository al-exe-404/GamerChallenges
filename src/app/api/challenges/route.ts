// Liste des défis : publique, avec filtres, tri et pagination dans l'URL
import { NextResponse, type NextRequest } from "next/server";
import { StatusCodes } from "http-status-codes";
import { listChallengesSchema } from "@/validation/challenge.schema";
import { listChallenges } from "@/services/challenge.service";

export async function GET(request: NextRequest) {
  try {
    // request.nextUrl.searchParams : les paramètres après le "?" de l'URL
    // Object.fromEntries les transforme en objet simple { difficulty: "hard", page: "2" } pour Zod
    const params = Object.fromEntries(request.nextUrl.searchParams);

    const result = listChallengesSchema.safeParse(params);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Certains filtres ne sont pas valides.",
          details: result.error.issues.map(function (issue) {
            return { field: issue.path.join("."), message: issue.message };
          }),
        },
        { status: StatusCodes.BAD_REQUEST }
      );
    }

    const data = await listChallenges(result.data);

    return NextResponse.json(data, { status: StatusCodes.OK });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Une erreur est survenue, réessaie plus tard." },
      { status: StatusCodes.INTERNAL_SERVER_ERROR }
    );
  }
}