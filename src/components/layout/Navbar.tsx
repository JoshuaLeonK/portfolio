"use client";

import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Navbar.module.css";

interface NavItem {
  key: string;
  href: string;
}

const navItems: NavItem[] = [
  { key: "inicio", href: "#inicio" },
  { key: "sobreMi", href: "#sobre-mi" },
  { key: "tecnologias", href: "#tecnologias" },
  { key: "proyectos", href: "#proyectos" },
  { key: "testimonios", href: "#testimonios" },
  { key: "contacto", href: "#contacto" },
];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer to trace active section
  useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href));
    
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          if (id) {
            setActiveSection(id);
          }
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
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
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.nav}`}>
          <a href="#inicio" className={styles.logo} onClick={(e) => handleLinkClick(e, "#inicio")}>
            <span className={styles.logoBrandName}>JoshuaDev</span>
            <span className={styles.logoDot}></span>
          </a>

          {/* Desktop Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <ul className={styles.navLinks}>
              {navItems.map((item) => {
                const targetId = item.href.substring(1);
                const isActive = activeSection === targetId;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
                    >
                      {t(`nav.${item.key}`)}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Language Switcher */}
            <div className={styles.langSelector}>
              <Globe size={15} className={styles.langIcon} />
              <button
                onClick={() => setLanguage("es")}
                className={`${styles.langBtn} ${language === "es" ? styles.activeLang : ""}`}
              >
                ES
              </button>
              <span className={styles.divider}>|</span>
              <button
                onClick={() => setLanguage("en")}
                className={`${styles.langBtn} ${language === "en" ? styles.activeLang : ""}`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={styles.mobileMenuBtn}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}>
        <ul className={styles.mobileLinks}>
          {navItems.map((item) => {
            const targetId = item.href.substring(1);
            const isActive = activeSection === targetId;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`${styles.mobileLink} ${isActive ? styles.mobileActiveLink : ""}`}
                >
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Language Switcher */}
        <div className={styles.mobileLangSelector}>
          <Globe size={18} />
          <button
            onClick={() => { setLanguage("es"); setIsMenuOpen(false); }}
            className={`${styles.langBtn} ${language === "es" ? styles.activeLang : ""}`}
          >
            Español
          </button>
          <span className={styles.divider}>•</span>
          <button
            onClick={() => { setLanguage("en"); setIsMenuOpen(false); }}
            className={`${styles.langBtn} ${language === "en" ? styles.activeLang : ""}`}
          >
            English
          </button>
        </div>
      </div>

      {/* Overlay Backdrop */}
      <div
        className={`${styles.overlay} ${isMenuOpen ? styles.overlayVisible : ""}`}
        onClick={toggleMenu}
      />
    </>
  );
}
