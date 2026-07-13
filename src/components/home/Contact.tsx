"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Loader2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Contact.module.css";

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [num1, setNum1] = useState<number | null>(null);
  const [num2, setNum2] = useState<number | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [interactedAt, setInteractedAt] = useState<number | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "372a1b5a-27b9-4b64-b859-45ec7748d5e6";

  useEffect(() => {
    setIsMounted(true);
    setNum1(Math.floor(Math.random() * 9) + 1);
    setNum2(Math.floor(Math.random() * 9) + 1);
  }, []);

  const handleInteraction = () => {
    if (!interactedAt) {
      setInteractedAt(Date.now());
    }
  };

  const isAnswerCorrect = num1 !== null && num2 !== null && parseInt(userAnswer, 10) === (num1 + num2);

  const sanitizeInput = (text: string): string => {
    return text
      .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, "")
      .replace(/<\/?[^>]+(>|$)/g, "")
      .trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Check captcha answer first (if javascript is mounted)
    if (isMounted && !isAnswerCorrect) return;

    // Honeypot check
    // bots often look for input named 'website' and fill it
    if (honeypot) {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitSuccess(true);
      setIsSubmitting(false);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setUserAnswer("");
      // Regenerate math challenge
      setNum1(Math.floor(Math.random() * 9) + 1);
      setNum2(Math.floor(Math.random() * 9) + 1);
      return;
    }

    // Time-based check: bots submit almost instantly after reading the page
    // If they interact and submit within 3 seconds, treat them as bot
    if (interactedAt && (Date.now() - interactedAt < 3000)) {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitSuccess(true);
      setIsSubmitting(false);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setUserAnswer("");
      // Regenerate math challenge
      setNum1(Math.floor(Math.random() * 9) + 1);
      setNum2(Math.floor(Math.random() * 9) + 1);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(false);

    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeInput(email);
    const sanitizedSubject = sanitizeInput(subject);
    const sanitizedMessage = sanitizeInput(message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: sanitizedName,
          email: sanitizedEmail,
          subject: sanitizedSubject || "Contacto Portafolio JoshuaDev",
          message: sanitizedMessage
        })
      });

      const result = await response.json();

      if (result.success) {
        setSubmitSuccess(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setUserAnswer("");
        // Regenerate math challenge
        setNum1(Math.floor(Math.random() * 9) + 1);
        setNum2(Math.floor(Math.random() * 9) + 1);
      } else {
        setSubmitError(true);
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }

    setTimeout(() => {
      setSubmitSuccess(false);
      setSubmitError(false);
    }, 6000);
  };

  return (
    <section id="contacto" className={`section ${styles.contact}`}>
      <div className="container">
        
        <div className={styles.sectionHeader}>
          <span className={styles.label}>{t("contact.label")}</span>
          <h2 className={styles.title}>{t("contact.title")}</h2>
          <p className={styles.description}>
            {t("contact.description")}
          </p>
        </div>

        <div className={styles.grid}>
          
          <div className={styles.infoColumn}>
            <div>
              <h3 className={styles.infoTitle}>{t("contact.infoTitle")}</h3>
              <p className={styles.infoText}>
                {t("contact.infoText")}
              </p>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <Mail size={20} />
                </div>
                <div className={styles.infoDetail}>
                  <span className={styles.infoLabel}>Email</span>
                  <a href="mailto:joshualion9@gmail.com" className={styles.infoValue}>
                    joshualion9@gmail.com
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={20} />
                </div>
                <div className={styles.infoDetail}>
                  <span className={styles.infoLabel}>{t("about.cards.location.title")}</span>
                  <span className={styles.infoValue}>{t("hero.card.location").split("(")[0].trim()}</span>
                </div>
              </div>
            </div>

            <div>
              <span className={styles.infoLabel} style={{ display: 'block', marginBottom: '8px' }}>
                {t("hero.ctaSecondary").toUpperCase()}
              </span>
              <div className={styles.socialRow}>
                <a
                  href="https://github.com/JoshuaLeonK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label="GitHub"
                >
                  <GithubIcon size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/j0shu4l/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={20} />
                </a>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <form className={styles.formCard} onSubmit={handleSubmit}>
              <div style={{ display: "none" }} aria-hidden="true">
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.formLabel}>{t("contact.form.name")}</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder={t("contact.form.namePlaceholder")}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    handleInteraction();
                  }}
                  className={styles.inputField}
                  disabled={isSubmitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.formLabel}>{t("contact.form.email")}</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder={t("contact.form.emailPlaceholder")}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    handleInteraction();
                  }}
                  className={styles.inputField}
                  disabled={isSubmitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject" className={styles.formLabel}>{t("contact.form.subject")}</label>
                <input
                  type="text"
                  id="subject"
                  placeholder={t("contact.form.subjectPlaceholder")}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    handleInteraction();
                  }}
                  className={styles.inputField}
                  disabled={isSubmitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.formLabel}>{t("contact.form.message")}</label>
                <textarea
                  id="message"
                  required
                  placeholder={t("contact.form.messagePlaceholder")}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    handleInteraction();
                  }}
                  className={styles.textareaField}
                  disabled={isSubmitting}
                />
              </div>

              {isMounted && num1 !== null && num2 !== null && (
                <div className={styles.verificationGroup}>
                  <label className={styles.formLabel}>
                    {t("contact.form.verification")} <span className={styles.requiredStar}>*</span>
                  </label>
                  <div className={styles.verificationRow}>
                    <span className={styles.verificationQuestion}>
                      {t("contact.form.verificationQuestion")
                        .replace("{num1}", String(num1))
                        .replace("{num2}", String(num2))}
                    </span>
                    <div className={styles.verificationInputWrapper}>
                      <input
                        type="text"
                        required
                        placeholder={t("contact.form.verificationPlaceholder")}
                        value={userAnswer}
                        onChange={(e) => {
                          setUserAnswer(e.target.value.replace(/\D/g, ""));
                          handleInteraction();
                        }}
                        className={`${styles.inputField} ${isAnswerCorrect ? styles.inputSuccess : ""}`}
                        disabled={isSubmitting}
                        maxLength={2}
                      />
                      {isAnswerCorrect && (
                        <span className={styles.checkmarkIcon} aria-label="Verified">
                          ✓
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {submitSuccess && (
                <div className={styles.successMessage}>
                  {t("contact.form.success")}
                </div>
              )}

              {submitError && (
                <div className={styles.errorMessage}>
                  Error sending message. Please try again later.
                </div>
              )}

              <button
                type="submit"
                className={styles.btnSubmit}
                disabled={isSubmitting || !name || !email || !message || (isMounted && !isAnswerCorrect)}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                    {t("contact.form.sending")}
                  </>
                ) : (
                  <>
                    <Send size={18} /> {t("contact.form.submit")}
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
