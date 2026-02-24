"use client";

import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container/Container";
import { socialProof } from "@/lib/content";
import styles from "./SocialProof.module.css";

export default function SocialProof() {
  const reducedMotion = useReducedMotion();

  return (
    <section className={styles.section} aria-label="Statystyki i partnerzy">
      <Container>
        <div className={styles.numbers}>
          {socialProof.numbers.map((item, i) => (
            <motion.div
              key={item.label}
              className={styles.stat}
              initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <span className={styles.value}>{item.value}</span>
              <span className={styles.label}>{item.label}</span>
            </motion.div>
          ))}
        </div>
        <div className={styles.logos}>
          {socialProof.logos.map((name) => (
            <div key={name} className={styles.logoPlaceholder}>
              {name}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
