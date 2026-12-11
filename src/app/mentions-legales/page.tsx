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
                GamerChallenges est un projet pédagogique réalisé par Laureen M,
                Alexandre C et Arnaud B, apprenants en formation Concepteur
                Développeur d’Applications (CDA), promotion Lisbonne – O’Clock.
              </p>

              <p>
                <strong>Adresse de contact :</strong>{" "}
                contact.gamerchallenges@gmail.com
              </p>
            </>
          ),
        },

        {
          title: "Direction de la publication",
          content: (
            <p>
              <strong>Directeur de la publication :</strong> Laureen M.
            </p>
          ),
        },

        {
          title: "Hébergement",
          content: (
            <>
              <p>
                <strong>Hébergement de l’application :</strong> Render (Render
                Services, Inc.).
              </p>

              <p>
                <strong>Adresse :</strong> 525 Brannan Street, Suite 300, San
                Francisco, CA 94107, États-Unis.
              </p>

              <p>
                <strong>Contact :</strong> legal@render.com.
              </p>

              <p>
                Render assure l’hébergement et la mise à disposition de la
                plateforme GamerChallenges.
              </p>

              <p>
                <strong>Hébergement de la base de données :</strong> Neon,
                service fourni par Neon, LLC, société du groupe Databricks, Inc.
              </p>

              <p>
                <strong>Société mère :</strong> Databricks, Inc.
              </p>

              <p>
                <strong>Adresse :</strong> 160 Spear Street, Suite 1300, San
                Francisco, CA 94105, États-Unis.
              </p>

              <p>
                <strong>Contact :</strong> legal@databricks.com.
              </p>

              <p>
                Neon fournit le service de base de données PostgreSQL utilisé
                par la plateforme GamerChallenges.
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
              Pour toute question concernant le site ou son contenu :
              contact.gamerchallenges@gmail.com
            </p>
          ),
        },
      ]}
    />
  );
}
