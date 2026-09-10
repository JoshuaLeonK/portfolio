"use client";

import { motion } from "framer-motion";
import { Star, Quote, TrendingUp, Building2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Testimonials.module.css";

interface TestimonialItem {
  id: string;
  metric: string;
  quote: string;
  clientName: string;
  role: string;
  company: string;
  project: string;
  stars: number;
}

export default function Testimonials() {
  const { t } = useLanguage();

  const testimonialsList: TestimonialItem[] = t("testimonials.list") || [];

  return (
    <section id="testimonios" className={`section ${styles.testimonials}`}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.label}>{t("testimonials.label")}</span>
          <h2 className={styles.title}>{t("testimonials.title")}</h2>
          <p className={styles.description}>
            {t("testimonials.description")}
          </p>
        </div>

        <div className={styles.grid}>
          {Array.isArray(testimonialsList) && testimonialsList.map((item, index) => (
            <motion.article
              key={item.id}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className={styles.cardTop}>
                <div className={styles.metricBadge}>
                  <TrendingUp size={14} className={styles.metricIcon} />
                  <span>{item.metric}</span>
                </div>
                <div className={styles.stars}>
                  {[...Array(item.stars || 5)].map((_, i) => (
                    <Star key={i} size={14} className={styles.starIcon} fill="var(--accent-gold)" />
                  ))}
                </div>
              </div>

              <div className={styles.quoteWrapper}>
                <Quote size={22} className={styles.quoteIcon} />
                <p className={styles.quoteText}>
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.avatar}>
                  {item.clientName.replace(/^(Ing\.|Lic\.)\s*/, "").split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div className={styles.authorInfo}>
                  <div className={styles.clientName}>{item.clientName}</div>
                  <div className={styles.clientRole}>{item.role}</div>
                  <div className={styles.companyRow}>
                    <Building2 size={12} className={styles.companyIcon} />
                    <span className={styles.clientCompany}>{item.company}</span>
                    <span className={styles.dotSeparator}>•</span>
                    <span className={styles.projectName}>{item.project}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
