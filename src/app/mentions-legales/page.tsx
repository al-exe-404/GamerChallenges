import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Informations légales relatives à la plateforme GamerChallenges.",
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      title="Mentions légales"
      introduction="Retrouvez les informations relatives à l’édition et à l’hébergement de GamerChallenges, ainsi qu’aux services externes utilisés par la plateforme."
      sections={[
        {
          title: "Éditeur du site",
          content: (
            <>
              <p>
                <strong>Nom du site :</strong> GamerChallenges.
              </p>
              <p>
                <strong>Éditeur / responsable de publication :</strong> à
                compléter avant mise en production.
              </p>
              <p>
                <strong>Statut et structure juridique :</strong> projet
                pédagogique réalisé dans le cadre de la formation Concepteur
                Développeur d’Applications (CDA), promotion Lisbonne — O’Clock.
                Ce projet ne constitue pas, à lui seul, une société ou une
                personne morale.
              </p>
              <p>
                <strong>Adresse de contact :</strong> à compléter avec une
                adresse de contact dédiée.
              </p>
            </>
          ),
        },
        {
          title: "Direction de la publication",
          content: (
            <p>
              Responsable de publication : à désigner et renseigner avant la
              mise en ligne publique du service.
            </p>
          ),
        },
        {
          title: "Hébergement",
          content: (
            <>
              <p>
                <strong>Hébergeur :</strong> à compléter après le choix de
                l’hébergeur de production.
              </p>
              <p>
                <strong>Adresse et coordonnées de l’hébergeur :</strong> à
                compléter.
              </p>
              <p>
                La base de données PostgreSQL est utilisée dans l’environnement
                de développement local via Docker Compose. Cette configuration
                locale ne désigne pas l’hébergeur de la version de production.
              </p>
            </>
          ),
        },
        {
          title: "Propriété intellectuelle et contenus",
          content: (
            <>
              <p>
                Les éléments propres à GamerChallenges (structure, textes,
                interface et code) sont issus d’un projet pédagogique collectif.
                Les droits applicables aux contributions de chaque auteur
                restent à respecter.
              </p>
              <p>
                Les noms, logos, jaquettes et autres éléments appartenant à des
                éditeurs de jeux ou à des tiers restent la propriété de leurs
                titulaires respectifs. Leur présence sur le site ne signifie pas
                que GamerChallenges est affilié à ces titulaires.
              </p>
            </>
          ),
        },
        {
          title: "Données de jeux et services tiers",
          content: (
            <>
              <p>
                Les informations relatives aux jeux vidéo (notamment noms,
                identifiants, slugs et images de couverture) peuvent provenir de{" "}
                <a href="https://rawg.io/" target="_blank" rel="noreferrer">
                  RAWG
                </a>
                . Les données et visuels concernés restent soumis aux droits et
                conditions de leurs titulaires et de RAWG.
              </p>
              <p>
                Les participations peuvent contenir des vidéos hébergées par
                YouTube. Leur lecture peut entraîner des échanges avec les
                services de Google/YouTube, soumis à leurs propres conditions et
                politiques de confidentialité.
              </p>
            </>
          ),
        },
        {
          title: "Contact",
          content: (
            <p>
              Pour toute question concernant le site ou son contenu : adresse de
              contact à compléter.
            </p>
          ),
        },
      ]}
    />
  );
}
