import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage/LegalPage";

export const metadata: Metadata = {
  title: "Conditions générales d’utilisation",
  description:
    "Conditions d’utilisation de la plateforme communautaire GamerChallenges.",
};

export default function CguPage() {
  return (
    <LegalPage
      title="Conditions générales d’utilisation"
      introduction="Les présentes conditions définissent les règles d’utilisation de GamerChallenges, une plateforme communautaire consacrée aux défis de jeux vidéo."
      sections={[
        {
          title: "Objet du service",
          content: (
            <p>
              GamerChallenges permet aux visiteurs de consulter des défis de
              jeux vidéo et un classement. Les membres peuvent créer un compte,
              proposer des défis, publier une participation sous forme de lien
              vidéo YouTube et voter pour les défis et les participations.
            </p>
          ),
        },
        {
          title: "Accès et compte membre",
          content: (
            <>
              <p>
                La consultation des pages publiques est accessible sans compte.
                Certaines fonctionnalités, notamment la proposition de défis, la
                participation et les votes, nécessitent un compte membre et une
                authentification.
              </p>
              <p>
                Lors de l’inscription, le membre fournit un pseudo, une adresse
                e-mail et un mot de passe. Il s’engage à fournir des
                informations exactes, à protéger ses identifiants et à ne pas
                utiliser le compte d’une autre personne.
              </p>
              <p>
                Le membre est responsable des actions réalisées depuis son
                compte. En cas d’utilisation suspecte, il doit contacter
                l’équipe via l’adresse de contact qui sera publiée dans les
                mentions légales.
              </p>
            </>
          ),
        },
        {
          title: "Règles de publication",
          content: (
            <>
              <p>
                Le membre reste responsable des contenus qu’il publie : titre,
                description et règles des défis, commentaires et liens vers les
                vidéos de participation.
              </p>
              <p>
                Il s’interdit notamment de publier des contenus illicites,
                injurieux, discriminatoires, menaçants, diffamatoires, portant
                atteinte aux droits d’autrui, ou contenant des données
                personnelles concernant une autre personne sans base légitime.
              </p>
              <p>
                Les liens vidéo doivent respecter le format accepté par la
                plateforme et les conditions d’utilisation de YouTube. Le membre
                doit disposer des droits nécessaires sur les contenus qu’il
                partage.
              </p>
            </>
          ),
        },
        {
          title: "Défis, participations et votes",
          content: (
            <ul>
              <li>Un membre ne peut envoyer qu’une participation par défi.</li>
              <li>
                Un membre ne peut voter qu’une fois pour un même défi ou une
                même participation ; son vote peut être retiré.
              </li>
              <li>Un membre ne peut pas voter pour sa propre participation.</li>
              <li>
                Les votes doivent être réalisés de bonne foi. Toute tentative de
                manipulation du classement ou de création de comptes à des fins
                de fraude peut entraîner une restriction d’accès.
              </li>
            </ul>
          ),
        },
        {
          title: "Modération et disponibilité",
          content: (
            <p>
              L’équipe se réserve la possibilité d’examiner les signalements et
              de retirer ou rendre inaccessible un contenu manifestement
              contraire aux présentes conditions ou à la loi. Le service est
              fourni dans le cadre d’un projet pédagogique ; sa disponibilité
              continue et l’absence d’interruption ne peuvent être garanties.
            </p>
          ),
        },
        {
          title: "Services et contenus de tiers",
          content: (
            <p>
              Le catalogue de jeux s’appuie notamment sur RAWG et les vidéos
              sont hébergées par YouTube. Ces services sont indépendants de
              GamerChallenges et restent soumis à leurs propres conditions
              d’utilisation.
            </p>
          ),
        },
        {
          title: "Données personnelles",
          content: (
            <p>
              Les traitements de données personnelles sont décrits dans la{" "}
              <Link href="/confidentialite">politique de confidentialité</Link>.
              Le membre peut exercer ses droits selon les modalités qui y sont
              indiquées.
            </p>
          ),
        },
        {
          title: "Modification des conditions et contact",
          content: (
            <>
              <p>
                Les présentes conditions pourront être mises à jour. La date de
                dernière mise à jour devra être indiquée en haut de cette page
                et les membres devront être informés des changements importants.
              </p>
              <p>
                Pour toute question ou demande : adresse de contact à compléter
                dans les mentions légales.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
