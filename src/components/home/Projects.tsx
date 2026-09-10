"use client";

import { motion } from "framer-motion";
import { ExternalLink, Calendar, User } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { projectsData } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Projects.module.css";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="proyectos" className={`section ${styles.projects}`}>
      <div className="container">
        
        <div className={styles.sectionHeader}>
          <span className={styles.label}>{t("projects.label")}</span>
          <h2 className={styles.title}>{t("projects.title")}</h2>
          <p className={styles.description}>
            {t("projects.description")}
          </p>
        </div>

        <motion.div layout className={styles.grid}>
          {projectsData.map((project) => (
            <article
              key={project.id}
              className={styles.card}
            >
              <div>
                <div className={styles.cardHeader}>
                  <span className={styles.categoryBadge}>
                    {t(`projects.categories.${project.category}`)}
                  </span>
                  <span className={styles.duration}>
                    <Calendar size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                    {project.duration}
                  </span>
                </div>

                <h3 className={styles.projectTitle}>
                  {t(`projects.list.${project.id}.title`)}
                </h3>
                
                <p className={styles.projectDesc}>
                  {t(`projects.list.${project.id}.description`)}
                </p>

                <div className={styles.roleInfo}>
                  <User size={14} />
                  <span>{t("projects.card.role")}: {project.role}</span>
                </div>
              </div>

              <div>
                <ul className={styles.tags}>
                  {project.tags.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className={styles.links}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      <GithubIcon size={16} />
                      {t("projects.card.github")}
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.link} ${styles.demoLink}`}
                    >
                      <ExternalLink size={16} />
                      {project.id === "barbero" ? t("projects.card.saas") : t("projects.card.demo")}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
