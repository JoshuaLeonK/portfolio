"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, MapPin, Download, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./About.module.css";

export default function About() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  } as const;

  return (
    <section id="sobre-mi" className={`section ${styles.about}`}>
      <div className="container">
        
        <div className={styles.grid}>
          
          <motion.div
            className={styles.biography}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className={styles.sectionHeader}>
              <span className={styles.label}>{t("about.label")}</span>
              <h2 className={styles.title}>{t("about.title")}</h2>
            </div>
            
            <div className={styles.text}>
              <motion.p variants={itemVariants}>
                {t("about.p1")}
              </motion.p>
              <motion.p variants={itemVariants} className={styles.highlight}>
                {t("about.p2")}
              </motion.p>
              <motion.p variants={itemVariants}>
                {t("about.p3")}
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            className={styles.stats}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.statCard}>
              <div className={styles.iconWrapper}>
                <Award size={22} />
              </div>
              <div className={styles.statContent}>
                <h3 className={styles.statTitle}>{t("about.cards.exp.title")}</h3>
                <p className={styles.statDesc}>{t("about.cards.exp.desc")}</p>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.iconWrapper}>
                <BookOpen size={22} />
              </div>
              <div className={styles.statContent}>
                <h3 className={styles.statTitle}>{t("about.cards.studies.title")}</h3>
                <p className={styles.statDesc}>{t("about.cards.studies.desc")}</p>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.iconWrapper}>
                <MapPin size={22} />
              </div>
              <div className={styles.statContent}>
                <h3 className={styles.statTitle}>{t("about.cards.location.title")}</h3>
                <p className={styles.statDesc}>{t("about.cards.location.desc")}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className={styles.recommendationWrapper}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.recommendationCard}>
            <div className={styles.quoteIcon}>
              <Quote size={40} />
            </div>
            
            <div className={styles.recommendationHeader}>
              <div>
                <h3 className={styles.recTitle}>{t("about.recommendation.title")}</h3>
                <span className={styles.recCompany}>{t("about.recommendation.company")}</span>
              </div>
              <span className={styles.recRole}>{t("about.recommendation.role")}</span>
            </div>

            <p className={styles.recBody}>
              &ldquo;{t("about.recommendation.body")}&rdquo;
            </p>

            <div className={styles.recFooter}>
              <span className={styles.recSignature}>{t("about.recommendation.signature")}</span>
              <a
                href="/recomendacion.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.downloadBtn}
              >
                <Download size={14} /> {t("about.recommendation.download")}
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.clientsSection}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className={styles.clientsLabel}>{t("about.clientsLabel")}</span>
          <div className={styles.clientsGrid}>
            
            <div className={styles.clientLogo}>
              <svg viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.svgLogo}>
                <path d="M15 10 L25 10 L25 40 L15 40 Z" fill="currentColor" opacity="0.8" />
                <path d="M20 5 L20 45" stroke="currentColor" strokeWidth="2" />
                <text x="35" y="32" fontFamily="var(--font-primary)" fontSize="18" fontWeight="700" fill="currentColor">ALCALDÍA</text>
                <text x="35" y="44" fontFamily="var(--font-secondary)" fontSize="10" fontWeight="500" fill="currentColor" opacity="0.6" letterSpacing="1">DISTRITAL</text>
              </svg>
            </div>

            <div className={styles.clientLogo}>
              <svg viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.svgLogo}>
                <rect x="15" y="12" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="3" />
                <circle cx="26" cy="23" r="4" fill="currentColor" />
                <text x="48" y="33" fontFamily="var(--font-primary)" fontSize="20" fontWeight="800" fill="currentColor">DigiSoft</text>
              </svg>
            </div>

            <div className={styles.clientLogo}>
              <svg viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.svgLogo}>
                <circle cx="25" cy="25" r="12" stroke="currentColor" strokeWidth="2" />
                <path d="M21 21 L29 29 M29 21 L21 29" stroke="currentColor" strokeWidth="2" />
                <text x="45" y="28" fontFamily="var(--font-primary)" fontSize="14" fontWeight="800" fill="currentColor" letterSpacing="0.5">LA VOZ DEL REY</text>
                <text x="45" y="40" fontFamily="var(--font-secondary)" fontSize="10" fontWeight="600" fill="currentColor" opacity="0.7">ETERNO FM</text>
              </svg>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
