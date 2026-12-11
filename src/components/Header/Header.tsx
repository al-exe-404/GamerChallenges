import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "@/lib/session";
import { verifyToken } from "@/lib/jwt";
import HeaderClient from "./HeaderClient";

// Composant serveur : vérifie l'état de connexion
export default async function Header() {
    // Récupère les cookies de la requête
    const cookieStore = await cookies();

    // Récupère le jeton d'authentification
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    // Vérifie le jeton s'il existe
    const session = token ? await verifyToken(token) : null;

    // Détermine si l'utilisateur est connecté
    const isAuthenticated = session !== null;

    // Transmet l'état de connexion au composant client
    return (
        <HeaderClient isAuthenticated={isAuthenticated} />
    );
}