import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Informations sur les données personnelles utilisées par GamerChallenges, leurs finalités et les droits des utilisateurs.",
};

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      introduction="Cette page explique quelles données sont utilisées par GamerChallenges, pourquoi elles le sont, comment elles sont protégées et comment exercer vos droits."
      sections={[
        {
          title: "01 — Responsable du traitement",
          content: (
            <>
              <p>
                GamerChallenges est un projet pédagogique réalisé par Laureen,
                Alexandre et Arnaud dans le cadre de la formation Concepteur
                Développeur d’Applications (CDA) auprès de l’organisme de
                formation O’Clock.
              </p>
              <p>
                Pour toute question relative à l’utilisation de vos données
                personnelles ou pour exercer vos droits, vous pouvez contacter
                l’équipe à l’adresse suivante :
              </p>
              <p>
                <strong>Adresse e-mail :</strong>{" "}
                <a href="mailto:contact.gamerchallenges@gmail.com">
                  contact.gamerchallenges@gmail.com
                </a>
              </p>
            </>
          ),
        },
        {
          title: "02 — Données traitées",
          content: (
            <>
              <p>
                Selon les fonctionnalités utilisées, GamerChallenges traite les
                catégories de données personnelles suivantes :
              </p>
              <ul>
                <li>
                  <strong>Données du compte :</strong> pseudo, adresse e-mail,
                  empreinte (hash) du mot de passe, avatar éventuel, rôle, date
                  d’acceptation des conditions générales d’utilisation, dates de
                  création et de mise à jour du compte.
                </li>
                <li>
                  <strong>Données des défis :</strong> titre, slug, description,
                  règles, difficulté, auteur, jeu associé, dates de création et
                  de mise à jour.
                </li>
                <li>
                  <strong>Données des participations :</strong> identifiant de
                  la vidéo YouTube, commentaire éventuel, défi concerné, auteur
                  et date de publication.
                </li>
                <li>
                  <strong>Données des votes :</strong> membre concerné, défi ou
                  participation votée et date du vote.
                </li>
                <li>
                  <strong>Données relatives aux jeux :</strong> identifiant
                  RAWG, nom, slug, adresse de l’image de couverture et date
                  d’ajout.
                </li>
                <li>
                  <strong>Données techniques de sécurité :</strong> adresse IP
                  et adresse e-mail utilisées pour identifier et limiter les
                  tentatives de connexion échouées.
                </li>
              </ul>
              <p>
                Les mots de passe ne sont jamais enregistrés en clair. Seule
                leur empreinte, calculée avec l’algorithme Argon2, est conservée
                dans la base de données.
              </p>
              <p>
                Les compteurs utilisés pour limiter les tentatives de connexion
                sont conservés temporairement en mémoire sur le serveur et ne
                sont pas enregistrés dans la base de données.
              </p>
            </>
          ),
        },
        {
          title: "03 — Finalités et bases légales",
          content: (
            <>
              <p>
                Les données personnelles sont utilisées pour les finalités
                suivantes :
              </p>
              <ul>
                <li>
                  <strong>Créer et gérer les comptes :</strong> inscription,
                  authentification, gestion des accès et maintien des sessions —
                  exécution du service demandé par l’utilisateur.
                </li>
                <li>
                  <strong>
                    Faire fonctionner les fonctionnalités communautaires :
                  </strong>{" "}
                  création et consultation des défis, publication des
                  participations et gestion des votes — exécution du service
                  demandé.
                </li>
                <li>
                  <strong>Assurer la sécurité de la plateforme :</strong>{" "}
                  limitation des tentatives de connexion et prévention des abus
                  — intérêt légitime à protéger le service et ses utilisateurs.
                </li>
                <li>
                  <strong>Respecter les obligations légales :</strong>{" "}
                  traitement des données lorsque cela est nécessaire au respect
                  d’une obligation légale.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "04 — Cookies et authentification",
          content: (
            <>
              <p>
                GamerChallenges utilise un cookie technique nécessaire à
                l’authentification des membres. Aucun cookie publicitaire ou
                outil de mesure d’audience n’est identifié dans l’implémentation
                actuelle.
              </p>
              <p>
                Lorsqu’un membre se connecte, le site utilise un cookie nommé{" "}
                <code>gc_token</code>, contenant un jeton d’authentification
                JWT. Ce cookie est indispensable au fonctionnement de la
                connexion.
              </p>
              <p>Il possède les caractéristiques suivantes :</p>
              <ul>
                <li>
                  <strong>HttpOnly :</strong> il n’est pas accessible au
                  JavaScript exécuté dans le navigateur.
                </li>
                <li>
                  <strong>Secure :</strong> il est transmis uniquement en HTTPS
                  en production.
                </li>
                <li>
                  <strong>SameSite=Lax :</strong> limite l’envoi du cookie dans
                  les contextes intersites.
                </li>
                <li>
                  <strong>Path=/ :</strong> il est valable sur l’ensemble du
                  site.
                </li>
              </ul>
              <p>
                Lorsqu’un membre ne coche pas la case « Rester connecté », le
                cookie est un cookie de session, destiné à être supprimé à la
                fermeture du navigateur. Lorsque cette case est cochée, le
                cookie est conservé pendant 24 heures.
              </p>
              <p>
                Dans les deux cas, le jeton d’authentification expire au bout de
                24 heures.
              </p>
              <p>
                Les vidéos des participations sont intégrées à l’aide du lecteur
                YouTube via le domaine
                <code> youtube-nocookie.com</code>, conçu pour limiter
                l’utilisation des cookies. Le chargement du lecteur est différé
                lorsque cela est possible. Des données techniques peuvent
                néanmoins être traitées par Google/YouTube lors du chargement et
                de l’utilisation du lecteur.
              </p>
            </>
          ),
        },
        {
          title: "05 — Destinataires et services tiers",
          content: (
            <>
              <p>
                Les données nécessaires au fonctionnement de GamerChallenges
                sont accessibles aux prestataires techniques qui assurent
                l’hébergement et certaines fonctionnalités du service.
              </p>
              <ul>
                <li>
                  <strong>Render (Render Services, Inc.) :</strong> hébergement
                  de l’application web GamerChallenges. L’environnement de
                  production est configuré dans la région de Frankfurt, en
                  Allemagne.
                </li>
                <li>
                  <strong>Neon :</strong> service de base de données PostgreSQL
                  utilisé pour stocker les données de la plateforme. La base de
                  production est configurée sur AWS Europe (Frankfurt), région
                  <code> eu-central-1</code>.
                </li>
                <li>
                  <strong>RAWG :</strong> service externe interrogé pour
                  rechercher des jeux vidéo et récupérer leurs informations.
                  Certaines informations obtenues sont ensuite enregistrées dans
                  la base de données GamerChallenges.
                </li>
                <li>
                  <strong>YouTube / Google :</strong> service externe utilisé
                  pour intégrer les vidéos des participations. Lorsque le
                  lecteur est chargé et utilisé, des données techniques peuvent
                  être traitées par Google/YouTube.
                </li>
              </ul>
              <p>
                Render et Neon sont des prestataires établis aux États-Unis,
                tandis que les infrastructures de production indiquées ci-dessus
                sont configurées en Europe, à Frankfurt. La localisation d’une
                infrastructure ne signifie pas nécessairement qu’aucun accès ou
                transfert hors de l’Espace économique européen ne peut avoir
                lieu.
              </p>
              <p>
                Les éventuels transferts de données personnelles hors de
                l’Espace économique européen doivent être encadrés conformément
                à la réglementation applicable et aux engagements contractuels
                des prestataires.
              </p>
              <p>
                Les données personnelles ne sont pas vendues ni communiquées à
                des tiers à des fins commerciales.
              </p>
              <p>Pour plus d’informations :</p>
              <ul>
                <li>
                  <a
                    href="https://rawg.io/privacy_policy"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Politique de confidentialité de RAWG
                  </a>
                </li>
                <li>
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Politique de confidentialité de Google
                  </a>
                </li>
                <li>
                  <a
                    href="https://render.com/privacy"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Politique de confidentialité de Render
                  </a>
                </li>
                <li>
                  <a
                    href="https://neon.com/privacy-policy"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Politique de confidentialité de Neon
                  </a>
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "06 — Durées de conservation",
          content: (
            <>
              <p>
                Les données sont conservées pendant la durée nécessaire au
                fonctionnement du service et à la réalisation des finalités pour
                lesquelles elles sont collectées.
              </p>
              <ul>
                <li>
                  <strong>Données du compte :</strong> conservées dans la base
                  de données tant que le compte existe. Une procédure de
                  suppression des comptes devra permettre de traiter les
                  demandes d’effacement.
                </li>
                <li>
                  <strong>Défis :</strong> conservés dans la base de données. Le
                  modèle prévoit qu’un défi puisse rester publié sans être
                  associé à son auteur lorsque le compte correspondant est
                  supprimé.
                </li>
                <li>
                  <strong>Participations et votes :</strong> les relations de la
                  base de données prévoient leur suppression en cascade avec le
                  compte ou la participation concernée.
                </li>
                <li>
                  <strong>Compteurs de limitation des connexions :</strong>{" "}
                  conservés en mémoire pendant 15 minutes maximum. Ils sont
                  supprimés à leur expiration, après une connexion réussie pour
                  le compte concerné ou lors du redémarrage du serveur.
                </li>
                <li>
                  <strong>Cookie d’authentification :</strong> cookie de session
                  supprimé à la fermeture du navigateur ou cookie persistant
                  limité à 24 heures. Le jeton expire dans tous les cas au bout
                  de 24 heures.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "07 — Vos droits",
          content: (
            <>
              <p>
                Conformément à la réglementation applicable en matière de
                protection des données personnelles, vous disposez, selon les
                conditions prévues par celle-ci, des droits suivants :
              </p>
              <ul>
                <li>
                  <strong>Droit d’accès :</strong> obtenir la confirmation que
                  vos données sont traitées et en obtenir une copie.
                </li>
                <li>
                  <strong>Droit de rectification :</strong> demander la
                  correction de données inexactes ou incomplètes.
                </li>
                <li>
                  <strong>Droit à l’effacement :</strong> demander la
                  suppression de vos données lorsque les conditions légales sont
                  réunies.
                </li>
                <li>
                  <strong>Droit à la limitation :</strong> demander la
                  suspension temporaire de certains traitements.
                </li>
                <li>
                  <strong>Droit d’opposition :</strong> vous opposer à certains
                  traitements fondés sur l’intérêt légitime.
                </li>
                <li>
                  <strong>Droit à la portabilité :</strong> récupérer les
                  données que vous avez fournies dans un format structuré
                  lorsque ce droit s’applique.
                </li>
              </ul>
              <p>
                Pour exercer vos droits ou poser une question concernant vos
                données personnelles, contactez-nous à l’adresse suivante :
              </p>
              <p>
                <a href="mailto:contact.gamerchallenges@gmail.com">
                  contact.gamerchallenges@gmail.com
                </a>
              </p>
              <p>
                Une réponse vous sera apportée dans un délai d’un mois à compter
                de la réception de votre demande, sous réserve des prolongations
                prévues par la réglementation.
              </p>
              <p>
                Vous pouvez également introduire une réclamation auprès de la
                Commission nationale de l’informatique et des libertés (CNIL) :{" "}
                <a href="https://www.cnil.fr/" target="_blank" rel="noreferrer">
                  www.cnil.fr
                </a>
                .
              </p>
            </>
          ),
        },
        {
          title: "08 — Sécurité",
          content: (
            <>
              <p>
                GamerChallenges met en œuvre des mesures techniques destinées à
                protéger les données personnelles et à limiter les accès non
                autorisés.
              </p>
              <ul>
                <li>
                  Mots de passe hachés avec Argon2 et jamais enregistrés en
                  clair.
                </li>
                <li>
                  Authentification par jeton JWT stocké dans un cookie HttpOnly.
                </li>
                <li>
                  Transmission du cookie uniquement en HTTPS en production.
                </li>
                <li>
                  Validation des données reçues par le serveur à l’aide de
                  schémas de validation.
                </li>
                <li>
                  Utilisation de Prisma pour les échanges avec la base de
                  données PostgreSQL.
                </li>
                <li>
                  Limitation des tentatives de connexion : blocage temporaire
                  après 5 échecs pour un même compte depuis une même adresse IP,
                  ou après 20 échecs depuis une même adresse IP, pendant 15
                  minutes.
                </li>
                <li>
                  Conservation temporaire des compteurs de limitation en mémoire
                  sur le serveur, sans enregistrement dans la base de données.
                </li>
                <li>
                  Accès à la base de données par l’intermédiaire du serveur de
                  l’application.
                </li>
              </ul>
              <p>
                Ces mesures sont adaptées à l’architecture actuelle du projet et
                peuvent évoluer en fonction des fonctionnalités et des besoins
                de sécurité.
              </p>
            </>
          ),
        },
        {
          title: "09 — Mise à jour de la politique",
          content: (
            <p>
              La présente politique de confidentialité peut être modifiée afin
              de tenir compte des évolutions de GamerChallenges, de ses
              fonctionnalités, de ses prestataires techniques ou de la
              réglementation applicable. La date de dernière mise à jour est
              indiquée en haut de cette page.
            </p>
          ),
        },
      ]}
    />
  );
}
