import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Informations sur les données personnelles utilisées par GamerChallenges et les droits des membres.",
};

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      introduction="Cette page explique quelles données sont utilisées par GamerChallenges, pourquoi elles le sont et comment les personnes concernées peuvent exercer leurs droits."
      sections={[
        {
          title: "Responsable du traitement",
          content: (
            <p>
              Le responsable du traitement et ses coordonnées doivent être
              renseignés avant la mise en production : identité ou structure
              responsable, adresse et adresse e-mail de contact.
            </p>
          ),
        },
        {
          title: "Données traitées",
          content: (
            <>
              <p>
                Selon les fonctionnalités utilisées, GamerChallenges traite les
                catégories de données suivantes :
              </p>
              <ul>
                <li>
                  <strong>Compte :</strong> pseudo, adresse e-mail, empreinte
                  (hash) du mot de passe, avatar éventuel, rôle et date de
                  création ou de mise à jour du compte.
                </li>
                <li>
                  <strong>Défis :</strong> titre, slug, description, règles,
                  difficulté, auteur et jeu associé.
                </li>
                <li>
                  <strong>Participations :</strong> identifiant de vidéo
                  YouTube, commentaire éventuel, défi concerné, auteur et date
                  de publication.
                </li>
                <li>
                  <strong>Votes :</strong> association entre le membre et le
                  défi ou la participation votée, ainsi que la date du vote.
                </li>
                <li>
                  <strong>Jeux :</strong> identifiant RAWG, nom, slug et adresse
                  de l’image de couverture lorsque ces informations sont
                  enregistrées dans la base.
                </li>
              </ul>
              <p>
                Le mot de passe n’est pas enregistré en clair : le projet
                prévoit son hachage avec Argon2.
              </p>
            </>
          ),
        },
        {
          title: "Finalités et bases légales",
          content: (
            <ul>
              <li>
                <strong>Créer et gérer les comptes :</strong> création du
                compte, connexion, gestion du profil et sécurisation de l’accès
                — exécution du service demandé.
              </li>
              <li>
                <strong>
                  Faire fonctionner les fonctionnalités communautaires :
                </strong>{" "}
                publier des défis, enregistrer les participations et gérer les
                votes et le classement — exécution du service demandé.
              </li>
              <li>
                <strong>Assurer la sécurité et prévenir les abus :</strong>{" "}
                protéger les comptes et garantir l’intégrité des votes — intérêt
                légitime à sécuriser la plateforme.
              </li>
              <li>
                <strong>Respecter les obligations applicables :</strong> lorsque
                cela est nécessaire — obligation légale.
              </li>
            </ul>
          ),
        },
        {
          title: "Cookies et authentification",
          content: (
            <p>
              Lorsqu’un membre se connecte, le site utilise un cookie technique
              nommé <code>gc_token</code> contenant le jeton d’authentification.
              D’après l’implémentation actuelle, ce cookie est configuré avec
              les attributs HttpOnly, SameSite=Lax et Secure en production ; sa
              durée de vie est de 24 heures. Il sert à maintenir la session et
              n’est pas destiné à la publicité. Cette page ne déclare pas
              l’utilisation de cookies de mesure d’audience ou publicitaires qui
              ne sont pas identifiés dans le projet fourni.
            </p>
          ),
        },
        {
          title: "Destinataires et services tiers",
          content: (
            <>
              <p>
                Les données nécessaires au fonctionnement de GamerChallenges
                sont hébergées par les prestataires techniques suivants :
              </p>
              <ul>
                <li>
                  <strong>Render :</strong> hébergement de l’application web
                  GamerChallenges.
                </li>
                <li>
                  <strong>Neon :</strong> hébergement et gestion de la base de
                  données PostgreSQL utilisée par la plateforme.
                </li>
              </ul>
              <p>
                Ces prestataires peuvent traiter des données personnelles dans
                le cadre des services qu’ils fournissent. Les modalités de
                traitement, les conditions contractuelles et les éventuels
                transferts de données hors de l’Union européenne doivent être
                vérifiés au regard de leurs engagements respectifs et de la
                réglementation applicable.
              </p>
              <p>
                <strong>RAWG :</strong> le service est interrogé pour rechercher
                des jeux. Certaines informations de jeux sont ensuite
                enregistrées dans la base GamerChallenges. Consulter la{" "}
                <a
                  href="https://rawg.io/privacy_policy"
                  target="_blank"
                  rel="noreferrer"
                >
                  politique de confidentialité de RAWG
                </a>
                .
              </p>
              <p>
                <strong>YouTube :</strong> les participations renvoient vers des
                vidéos YouTube. Lorsque ces vidéos sont affichées ou lues via
                les services YouTube, des données techniques peuvent être
                traitées par Google/YouTube selon leurs propres règles.
                Consulter les{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                >
                  règles de confidentialité de Google
                </a>
                .
              </p>
            </>
          ),
        },
        {
          title: "Durées de conservation",
          content: (
            <p>
              Les durées exactes de conservation doivent être définies par le
              responsable du traitement avant la mise en production. Elles
              devront distinguer les données du compte, les contenus publiés,
              les votes, les journaux techniques éventuels et les données
              conservées pour répondre à une obligation légale. La suppression
              d’un compte est prévue dans les fonctionnalités de gestion du
              compte ; les modalités de conservation ou d’anonymisation des
              contenus associés devront être précisées.
            </p>
          ),
        },
        {
          title: "Droits des personnes",
          content: (
            <>
              <p>
                Dans les conditions prévues par la réglementation, les personnes
                concernées peuvent demander l’accès à leurs données, leur
                rectification, leur effacement, la limitation du traitement,
                s’opposer à certains traitements et demander la portabilité des
                données lorsque ce droit s’applique.
              </p>
              <p>
                Le projet prévoit une fonction d’export des données personnelles
                et une fonction de suppression du compte depuis l’espace « Mon
                compte ». Pour toute demande ou difficulté, contacter le
                responsable du traitement à l’adresse qui sera indiquée dans les
                mentions légales.
              </p>
              <p>
                Il est également possible d’introduire une réclamation auprès de
                la{" "}
                <a href="https://www.cnil.fr/" target="_blank" rel="noreferrer">
                  CNIL
                </a>
                .
              </p>
            </>
          ),
        },
        {
          title: "Sécurité",
          content: (
            <p>
              Le projet met en œuvre des mesures techniques adaptées à son
              fonctionnement, notamment le hachage des mots de passe,
              l’authentification par cookie HttpOnly et l’utilisation de
              requêtes via Prisma. Les mesures d’exploitation, de sauvegarde, de
              contrôle des accès et de gestion des incidents devront être
              documentées pour l’environnement de production.
            </p>
          ),
        },
        {
          title: "Mise à jour de la politique",
          content: (
            <p>
              Cette politique pourra évoluer avec les fonctionnalités et les
              prestataires du service. La date de mise à jour devra être
              renseignée et affichée en haut de la page.
            </p>
          ),
        },
      ]}
    />
  );
}
