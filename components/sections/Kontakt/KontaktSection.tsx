"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/ui/Section/Section";
import Button from "@/components/ui/Button/Button";
import { contact as contactContent } from "@/lib/content";
import { contactSchema, type ContactFormData } from "@/lib/contactSchema";
import styles from "./KontaktSection.module.css";

export default function KontaktSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const reducedMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || undefined,
          message: data.message,
        }),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section
      id="kontakt"
      title={contactContent.title}
      subtitle={contactContent.subtitle}
      variant="alt"
    >
      <div className={styles.grid}>
        <motion.div
          className={styles.formWrap}
          initial={reducedMotion ? undefined : { opacity: 0, x: -16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
            <div className={styles.field}>
              <label htmlFor="contact-name">Imię i nazwisko *</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                {...register("name")}
                className={errors.name ? styles.inputError : ""}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <span id="name-error" className={styles.error} role="alert">
                  {errors.name.message}
                </span>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email">E-mail *</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                {...register("email")}
                className={errors.email ? styles.inputError : ""}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <span id="email-error" className={styles.error} role="alert">
                  {errors.email.message}
                </span>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-phone">Telefon</label>
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                {...register("phone")}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-message">Wiadomość *</label>
              <textarea
                id="contact-message"
                rows={5}
                {...register("message")}
                className={errors.message ? styles.inputError : ""}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <span id="message-error" className={styles.error} role="alert">
                  {errors.message.message}
                </span>
              )}
            </div>
            {status === "success" && (
              <p className={styles.statusSuccess} role="status">
                {contactContent.formSuccess}
              </p>
            )}
            {status === "error" && (
              <p className={styles.statusError} role="alert">
                {contactContent.formError}
              </p>
            )}
            <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Wysyłanie…" : "Wyślij wiadomość"}
            </Button>
          </form>
        </motion.div>

        <motion.div
          className={styles.sidebar}
          initial={reducedMotion ? undefined : { opacity: 0, x: 16 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.info}>
            <p>
              <strong>E-mail</strong>
              <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a>
            </p>
            <p>
              <strong>Telefon</strong>
              <a href={`tel:${contactContent.phone.replace(/\s/g, "")}`}>{contactContent.phone}</a>
            </p>
            <p>
              <strong>Adres</strong>
              <span>{contactContent.address}</span>
            </p>
          </div>
          <div className={styles.mapPlaceholder}>
            <span>Mapa (placeholder)</span>
            <span className={styles.mapHint}>ul. Przykładowa 1, Warszawa</span>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
