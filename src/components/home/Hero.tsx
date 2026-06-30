"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Briefcase, GraduationCap, CheckCircle, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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

  const cardLeftVariants = {
    hidden: { opacity: 0, scale: 0.9, x: -20, rotateY: 5 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        delay: 0.4,
      },
    },
  } as const;

  const cardRightVariants = {
    hidden: { opacity: 0, scale: 0.9, x: 20, rotateY: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        delay: 0.55,
      },
    },
  } as const;

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="inicio" className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          
          <motion.div
            className={styles.content}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className={styles.greeting} variants={itemVariants}>
              {t("hero.greeting")}
            </motion.div>
            
            <motion.h1 className={styles.title} variants={itemVariants}>
              <span className={styles.nameHighlight}>{t("hero.title")}</span>
            </motion.h1>
            
            <motion.h2 className={styles.subtitle} variants={itemVariants}>
              {t("hero.subtitle")}
            </motion.h2>

            <motion.div className={styles.tagline} variants={itemVariants}>
              <span>{t("hero.tagline")}</span>
            </motion.div>
            
            <motion.p className={styles.description} variants={itemVariants}>
              {t("hero.description")}
            </motion.p>
            
            <motion.div className={styles.actions} variants={itemVariants}>
              <a
                href="#proyectos"
                onClick={(e) => handleScrollTo(e, "#proyectos")}
                className={styles.btnPrimary}
              >
                {t("hero.ctaPrimary")} <ArrowRight size={18} />
              </a>
              <a
                href="#contacto"
                onClick={(e) => handleScrollTo(e, "#contacto")}
                className={styles.btnSecondary}
              >
                {t("hero.ctaSecondary")}
              </a>
            </motion.div>
          </motion.div>

          <div className={styles.visual}>
            <div className={styles.cardsContainer}>
              
              <motion.div
                className={`${styles.visualCard} ${styles.cardLeft}`}
                variants={cardLeftVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div
                  style={{ display: "flex", flexDirection: "column", gap: "18px", width: "100%" }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut"
                  }}
                >
                  <div className={styles.cardHeader}>
                    <div className={styles.brandTitle}>
                      {t("hero.card.title")}
                    </div>
                    <div className={styles.statusIndicator}>
                      <span className={styles.statusDot}></span>
                      Available
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <div className={styles.profileRow}>
                      <Briefcase size={16} className={styles.rowIcon} />
                      <div>
                        <span className={styles.rowTitle}>{t("hero.card.experience")}</span>
                      </div>
                    </div>

                    <div className={styles.profileRow}>
                      <MapPin size={16} className={styles.rowIcon} />
                      <div>
                        <span className={styles.rowTitle}>{t("hero.card.location")}</span>
                        <span className={styles.rowSub}>{t("hero.card.locationRemote")}</span>
                      </div>
                    </div>

                    <div className={styles.profileRow}>
                      <GraduationCap size={16} className={styles.rowIcon} />
                      <div>
                        <span className={styles.rowTitle}>{t("about.cards.studies.title")}</span>
                        <span className={styles.rowSub}>{t("hero.tagline").split("•")[0].trim()}</span>
                      </div>
                    </div>

                    <div className={styles.profileRow}>
                      <CheckCircle size={16} className={styles.rowIcon} />
                      <div>
                        <span className={styles.rowTitle}>{t("hero.card.focus")}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                className={`${styles.codeCard} ${styles.cardRight}`}
                variants={cardRightVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div
                  style={{ display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}
                  animate={{ y: [0, 6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    delay: 0.5,
                    ease: "easeInOut"
                  }}
                >
                  <div className={styles.codeHeader}>
                    <div className={styles.circles}>
                      <span className={styles.circleRed}></span>
                      <span className={styles.circleYellow}></span>
                      <span className={styles.circleGreen}></span>
                    </div>
                    <div className={styles.codeTitle}>
                      <Terminal size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                      developer.json
                    </div>
                  </div>
                  <div className={styles.codeContent}>
                    <div>
                      <span className={styles.codeKey}>const</span> <span className={styles.codeValue}>developer</span> = &#123;
                    </div>
                    <div style={{ paddingLeft: '14px' }}>
                      <span className={styles.codeKey}>name</span>: <span className={styles.codeString}>&quot;Adalberto León&quot;</span>,
                    </div>
                    <div style={{ paddingLeft: '14px' }}>
                      <span className={styles.codeKey}>alias</span>: <span className={styles.codeString}>&quot;Joshua&quot;</span>,
                    </div>
                    <div style={{ paddingLeft: '14px' }}>
                      <span className={styles.codeKey}>experience</span>: <span className={styles.codeString}>&quot;3+ Years&quot;</span>,
                    </div>
                    <div style={{ paddingLeft: '14px' }}>
                      <span className={styles.codeKey}>skills</span>: [<span className={styles.codeString}>&quot;Node.js&quot;</span>, <span className={styles.codeString}>&quot;Laravel&quot;</span>, <span className={styles.codeString}>&quot;React&quot;</span>]
                    </div>
                    <div>&#125;;</div>
                  </div>
                </motion.div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
