"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/ui/Section/Section";
import { metamorfozyItems } from "@/lib/content";
import styles from "./MetamorfozySection.module.css";

export default function MetamorfozySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const item = metamorfozyItems[activeIndex];

  return (
    <Section
      id="metamorfozy"
      title="Metamorfozy"
      subtitle="Prawdziwe wyniki moich podopiecznych. Przed i po współpracy."
      variant="default"
    >
      <div className={styles.wrapper}>
        <motion.div
          className={styles.card}
          key={activeIndex}
          initial={reducedMotion ? undefined : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.beforeAfter}>
            <div className={styles.half}>
              <span className={styles.label}>{item.beforeLabel}</span>
              <div className={styles.placeholderImg} />
            </div>
            <div className={styles.half}>
              <span className={styles.label}>{item.afterLabel}</span>
              <div className={styles.placeholderImg} />
            </div>
          </div>
          <div className={styles.meta}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.duration}>{item.duration}</span>
          </div>
        </motion.div>

        <div className={styles.controls}>
          {metamorfozyItems.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.dot} ${i === activeIndex ? styles.active : ""}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Slajd ${i + 1}`}
              aria-current={i === activeIndex}
            />
          ))}
        </div>

        <div className={styles.navButtons}>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev === 0 ? metamorfozyItems.length - 1 : prev - 1))}
            aria-label="Poprzedni slajd"
            className={styles.navBtn}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev === metamorfozyItems.length - 1 ? 0 : prev + 1))}
            aria-label="Następny slajd"
            className={styles.navBtn}
          >
            →
          </button>
        </div>
      </div>
    </Section>
  );
}
