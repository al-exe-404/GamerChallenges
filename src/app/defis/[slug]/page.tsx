import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getChallengeBySlug } from "@/services/challenge.service";
import styles from "./ChallengeDetail.module.css";

// Traduit la difficulté pour l'affichage
function getDifficultyLabel(difficulty: string) {
  switch (difficulty) {
    case "easy":
      return "Facile";
    case "medium":
      return "Moyen";
    case "hard":
      return "Difficile";
    case "extreme":
      return "Extrême";
    default:
      return difficulty;
  }
}

// Page de détail d'un défi
export default async function ChallengeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Next.js 16 : les paramètres de route sont asynchrones
  const { slug } = await params;

  // Récupération du défi depuis la base de données
  const challenge = await getChallengeBySlug(slug);

  // Si le défi n'existe pas, Next.js affiche la page 404
  if (!challenge) {
    notFound();
  }

  // Formatage de la date de création
  const creationDate = new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(challenge.createdAt);

  return (
    <div className={styles.container}>
      <Link href="/defis" className={styles.backLink}>
        ← Retour aux défis
      </Link>

      {/* En-tête du défi */}
      <section className={styles.hero}>
        {challenge.game.coverUrl && (
          <div className={styles.cover}>
            <Image
              src={challenge.game.coverUrl}
              alt={`Illustration du jeu ${challenge.game.name}`}
              width={440}
              height={248}
              preload
              className={styles.coverImage}
            />
          </div>
        )}

        <div className={styles.heroContent}>
          <p className={styles.gameName}>{challenge.game.name}</p>

          <h1>{challenge.title}</h1>

          <span className={styles.difficulty}>
            {getDifficultyLabel(challenge.difficulty)}
          </span>

          <p className={styles.author}>
            Proposé par{" "}
            <strong>{challenge.user?.pseudo ?? "Auteur supprimé"}</strong>
          </p>

          <p className={styles.date}>Publié le {creationDate}</p>
        </div>
      </section>

      {/* Statistiques du défi */}
      <section className={styles.stats} aria-label="Statistiques du défi">
        <div className={styles.stat}>
          <strong>{challenge._count.votes}</strong>
          <span>Votes</span>
        </div>

        <div className={styles.stat}>
          <strong>{challenge._count.participations}</strong>
          <span>Participations</span>
        </div>
      </section>

      {/* Présentation du défi */}
      <section className={styles.section}>
        <h2>Description du défi</h2>
        <p className={styles.description}>{challenge.description}</p>
      </section>

      {/* Règles du défi */}
      <section className={styles.section}>
        <h2>Règles à respecter</h2>
        <p className={styles.description}>{challenge.rules}</p>
      </section>

      {/* Liste des participations */}
      <section className={styles.section}>
        <h2>Participations ({challenge.participations.length})</h2>

        {challenge.participations.length === 0 ? (
          <p className={styles.empty}>
            Aucune participation pour le moment. Sois le premier à relever ce
            défi !
          </p>
        ) : (
          <div className={styles.participations}>
            {challenge.participations.map((participation) => (
              <article key={participation.id} className={styles.participation}>
                <div className={styles.participationHeader}>
                  <h3>{participation.user.pseudo}</h3>

                  <span className={styles.voteCount}>
                    {participation._count.votes}{" "}
                    {participation._count.votes > 1 ? "votes" : "vote"}
                  </span>
                </div>

                <div className={styles.video}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${participation.youtubeId}`}
                    title={`Vidéo de ${participation.user.pseudo}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                {participation.comment && (
                  <p className={styles.comment}>{participation.comment}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
