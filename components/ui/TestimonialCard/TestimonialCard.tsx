"use client";

import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import Card from "../Card/Card";
import styles from "./TestimonialCard.module.css";

export default function TestimonialCard({
  quote,
  author,
  role,
}: {
  quote: string;
  author: string;
  role: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
    >
      <Card as="article" className={styles.testimonial}>
        <blockquote className={styles.quote}>{quote}</blockquote>
        <footer className={styles.footer}>
          <cite className={styles.author}>{author}</cite>
          <span className={styles.role}>{role}</span>
        </footer>
      </Card>
    </motion.div>
  );
}
