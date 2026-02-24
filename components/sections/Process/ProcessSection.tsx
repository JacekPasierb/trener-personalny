"use client";

import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/ui/Section/Section";
import { processSteps } from "@/lib/content";
import styles from "./ProcessSection.module.css";

export default function ProcessSection() {
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="jak-pracuje"
      title="Jak pracuję"
      subtitle="Prosty, przejrzysty proces od pierwszego spotkania po realizację celów."
      variant="alt"
    >
      <div className={styles.grid}>
        {processSteps.map((step, i) => (
          <motion.article
            key={step.step}
            className={styles.step}
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <span className={styles.number} aria-hidden>
              {String(step.step).padStart(2, "0")}
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.description}>{step.description}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
