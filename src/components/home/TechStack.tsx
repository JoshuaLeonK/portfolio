"use client";

import { Server, Layout, Database, Cpu, Wrench } from "lucide-react";
import { skillsData } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./TechStack.module.css";

export default function TechStack() {
  const { t, language } = useLanguage();

  const getSkillSub = (name: string): string => {
    const isEn = language === "en";
    const dict: Record<string, { es: string; en: string }> = {
      "Node.js / Express": { es: "Entorno de ejecución backend", en: "Backend runtime environment" },
      ".NET / C#": { es: "Desarrollo de servicios y APIs robustas", en: "Robust backend services & APIs" },
      "Laravel (PHP)": { es: "Framework estructurado backend", en: "Structured backend framework" },
      "APIs RESTful": { es: "Arquitectura y diseño de endpoints", en: "Endpoint architecture & design" },
      "Autenticación (JWT, OAuth)": { es: "Seguridad y control de acceso", en: "Security & access control" },
      "Arquitectura de Software": { es: "Patrones y diseño de sistemas", en: "Patterns & systems design" },
      "React.js": { es: "Biblioteca para interfaces de usuario", en: "Library for user interfaces" },
      "Next.js": { es: "Framework React para producción", en: "React framework for production" },
      "TypeScript": { es: "Tipado estático seguro sobre JS", en: "Safe static typing over JS" },
      "HTML5 / Vanilla CSS": { es: "Estructura y diseño web nativo", en: "Native web structure & styling" },
      "Framer Motion": { es: "Animaciones y micro-interacciones", en: "Animations & micro-interactions" },
      "PostgreSQL": { es: "Base de datos relacional robusta", en: "Robust relational database" },
      "SQL (Consultas & Procedimientos)": { es: "Consultas complejas, DDL/DML y optimización", en: "Complex queries, DDL/DML & optimization" },
      "MySQL / MariaDB": { es: "Base de datos relacional estándar", en: "Standard relational database" },
      "MongoDB": { es: "Base de datos documental NoSQL", en: "Documental NoSQL database" },
      "Optimización de Consultas": { es: "Aceleración e indexación de datos", en: "Data acceleration & indexing" },
      "Diseño de Esquemas": { es: "Modelado lógico de bases de datos", en: "Logical database modeling" },
      "Web Scraping (Puppeteer)": { es: "Extracción e ingesta automatizada", en: "Automated extraction & ingestion" },
      "Integración de Webhooks": { es: "Comunicación reactiva entre apps", en: "Event-driven communication" },
      "Cron Jobs & Tareas Programadas": { es: "Automatización de tareas en background", en: "Background task automation" },
      "Automatización de Workflows": { es: "Sincronización de flujos y datos", en: "Flows & data synchronization" },
      "Git / GitHub": { es: "Control de versiones y Gitflow", en: "Version control & Gitflow" },
      "Docker": { es: "Contenedores y virtualización", en: "Containers & virtualization" },
      "Vercel / VPS Linux": { es: "Servidores, despliegue y SSH", en: "Servers, deployment & SSH" },
      "Postman": { es: "Pruebas y documentación de APIs", en: "API testing & documentation" },
      "Inglés (Lectura Técnica / A2)": { es: "Documentación y lectura técnica", en: "Technical reading & docs" }
    };

    const entry = dict[name];
    if (entry) {
      return isEn ? entry.en : entry.es;
    }
    return isEn ? "Technical stack skill" : "Habilidad del stack técnico";
  };

  const renderSkillCards = (skills: { name: string; level: string }[]) => {
    return (
      <div className={styles.skillsGrid}>
        {skills.map((skill) => (
          <div key={skill.name} className={styles.skillCard}>
            <div className={styles.skillCardContent}>
              <span className={styles.skillName}>{skill.name}</span>
              <span className={styles.skillSub}>{getSkillSub(skill.name)}</span>
            </div>
            <span className={styles.levelIndicator}>
              {skill.level === "Experto" ? "Expert" : skill.level === "Avanzado" ? "Advanced" : "Intermediate"}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section id="tecnologias" className={`section ${styles.techStack}`}>
      <div className="container">
        
        <div className={styles.sectionHeader}>
          <span className={styles.label}>{t("skills.label")}</span>
          <h2 className={styles.title}>{t("skills.title")}</h2>
          <p className={styles.description}>
            {t("skills.description")}
          </p>
        </div>

        <div className={styles.groupedGrid}>
          <div className={styles.groupCard}>
            <h3 className={styles.groupTitle}>
              <Server size={16} className={styles.groupIcon} /> {t("skills.categories.backend")}
            </h3>
            {renderSkillCards(skillsData.backend)}
          </div>

          <div className={styles.groupCard}>
            <h3 className={styles.groupTitle}>
              <Layout size={16} className={styles.groupIcon} /> {t("skills.categories.frontend")}
            </h3>
            {renderSkillCards(skillsData.frontend)}
          </div>

          <div className={styles.groupCard}>
            <h3 className={styles.groupTitle}>
              <Database size={16} className={styles.groupIcon} /> {t("skills.categories.databases")}
            </h3>
            {renderSkillCards(skillsData.databases)}
          </div>

          <div className={styles.groupCard}>
            <h3 className={styles.groupTitle}>
              <Cpu size={16} className={styles.groupIcon} /> {t("skills.categories.automation")}
            </h3>
            {renderSkillCards(skillsData.automation)}
          </div>

          <div className={styles.groupCard}>
            <h3 className={styles.groupTitle}>
              <Wrench size={16} className={styles.groupIcon} /> {t("skills.categories.tools")}
            </h3>
            {renderSkillCards(skillsData.tools)}
          </div>
        </div>

      </div>
    </section>
  );
}
