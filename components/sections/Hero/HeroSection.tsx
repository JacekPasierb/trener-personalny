"use client";

import { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button/Button";
import Badge from "@/components/ui/Badge/Badge";
import { hero } from "@/lib/content";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const reducedMotion = useReducedMotion();
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !blobRef.current) return;
    const el = blobRef.current;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.bg}>
        <div
          ref={blobRef}
          className={styles.blob}
          aria-hidden="true"
        />
        <div className={styles.gradient} />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className={styles.badge}>{hero.badge}</Badge>
          </motion.div>
          <motion.h1
            id="hero-heading"
            className={styles.headline}
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {hero.headline}
          </motion.h1>
          <motion.p
            className={styles.subline}
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {hero.subline}
          </motion.p>
          <motion.div
            className={styles.ctas}
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button as="a" href="#kontakt" variant="primary" size="lg">
              {hero.ctaPrimary}
            </Button>
            <Button as="a" href="#metamorfozy" variant="secondary" size="lg">
              {hero.ctaSecondary}
            </Button>
          </motion.div>
        </div>

        <motion.div
          className={styles.graphic}
          initial={reducedMotion ? undefined : { opacity: 0, x: 24 }}
          animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <div className={styles.graphicInner}>
            <div className={styles.placeholder} aria-hidden>
              <span className={styles.placeholderShape} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
