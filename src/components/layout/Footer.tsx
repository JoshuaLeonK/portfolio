"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./Footer.module.css";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div>
          <div className={styles.brand}>
            Adalberto León<span className={styles.brandDot}>.</span>
          </div>
          <p className={styles.copyright}>
            &copy; {currentYear} • {t("hero.subtitle")} • {t("about.cards.location.title")}
          </p>
        </div>

        <ul className={styles.links}>
          <li>
            <a href="#inicio" className={styles.link}>
              {t("nav.inicio")}
            </a>
          </li>
          <li>
            <a href="#sobre-mi" className={styles.link}>
              {t("nav.sobreMi")}
            </a>
          </li>
          <li>
            <a href="#tecnologias" className={styles.link}>
              {t("nav.tecnologias")}
            </a>
          </li>
          <li>
            <a href="#proyectos" className={styles.link}>
              {t("nav.proyectos")}
            </a>
          </li>
          <li>
            <a href="#testimonios" className={styles.link}>
              {t("nav.testimonios")}
            </a>
          </li>
          <li>
            <a href="#contacto" className={styles.link}>
              {t("nav.contacto")}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
