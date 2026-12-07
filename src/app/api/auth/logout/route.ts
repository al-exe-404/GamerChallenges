// Déconnexion : supprime le cookie (le jeton n'est plus envoyé par le navigateur)
import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { clearAuthCookie } from "@/lib/session";

// POST et pas GET : un simple lien ou une image piégée ne doit pas pouvoir déconnecter quelqu'un
export async function POST() {
  const response = NextResponse.json({ message: "Tu es déconnecté." }, { status: StatusCodes.OK });
  clearAuthCookie(response);
  return response;
}