import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon/ComingSoon";

// Titre de l'onglet + page non indexée par les moteurs de recherche
export const metadata: Metadata = {
    title: "Mon compte",
    robots: { index: false },
};

// Page provisoire : l'espace "Mon compte" arrive au Sprint 2
export default function AccountPage() {
    return (
        <ComingSoon
            title="Mon compte"
            description="Ton espace personnel arrive bientôt : tu pourras y retrouver tes défis, tes participations et gérer tes données. Pour toute demande sur tes données en attendant, écris-nous à l'adresse indiquée dans les mentions légales."
        />
    );
}