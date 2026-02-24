"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../Container/Container";
import styles from "./Section.module.css";

export default function Section({
  id,
  children,
  title,
  subtitle,
  className = "",
  containerSize = "default",
  variant = "default",
}: {
  id?: string;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  containerSize?: "narrow" | "default" | "wide";
  variant?: "default" | "alt" | "dark";
}) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      ref={ref}
      className={`${styles.section} ${styles[variant]} ${className}`.trim()}
      aria-labelledby={title ? `${id ?? "section"}-heading` : undefined}
    >
      <Container size={containerSize}>
        {(title || subtitle) && (
          <header className={styles.header}>
            {title && (
              <motion.h2
                id={id ? `${id}-heading` : "section-heading"}
                className={styles.title}
                initial={!!reducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={!!reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {title}
              </motion.h2>
            )}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
