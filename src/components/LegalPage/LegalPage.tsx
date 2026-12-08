import type { ReactNode } from "react";
import styles from "./LegalPage.module.css";

type LegalSection = {
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  title: string;
  introduction: string;
  updatedAt?: string;
  sections: LegalSection[];
};

export default function LegalPage({
  title,
  introduction,
  updatedAt = "À compléter",
  sections,
}: LegalPageProps) {
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>GamerChallenges · Informations</p>
        <h1>{title}</h1>
        <p className={styles.introduction}>{introduction}</p>
        <p className={styles.updated}>Dernière mise à jour : {updatedAt}</p>
      </header>

      <div className={styles.notice} role="note">
        <strong>Projet pédagogique — informations à compléter</strong>
        <p>
          GamerChallenges est réalisé dans le cadre d’une formation. Les champs
          signalés comme « à compléter » devront être renseignés et ces textes
          validés avant toute mise en production.
        </p>
      </div>

      <div className={styles.sections}>
        {sections.map(function (section, index) {
          return (
            <section className={styles.section} key={section.title}>
              <h2>
                <span className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <div className={styles.content}>{section.content}</div>
            </section>
          );
        })}
      </div>
    </article>
  );
}
