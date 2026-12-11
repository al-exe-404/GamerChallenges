import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon/ComingSoon";

// Titre de l'onglet + page non indexée par les moteurs de recherche tant qu'elle est vide
export const metadata: Metadata = {
    title: "Classement",
    robots: { index: false },
};

// Page provisoire : le classement arrive au Sprint 2
export default function RankingPage() {
    return (
        <ComingSoon
            title="Classement des joueurs"
            description="Le classement des joueurs les plus actifs et les plus appréciés de la communauté arrive bientôt. En attendant, relève des défis pour grimper dès son lancement !"
        />
    );
}