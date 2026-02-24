"use client";

import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import Button from "../Button/Button";
import Card from "../Card/Card";
import styles from "./PricingCard.module.css";

export interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: readonly string[];
  cta: string;
  highlighted: boolean;
  onCtaClick?: () => void;
}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  highlighted,
  onCtaClick,
}: PricingCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={styles.wrapper}
      initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
    >
      <Card as="article" className={`${styles.card} ${highlighted ? styles.highlighted : ""}`.trim()}>
        {highlighted && <div className={styles.badge}>Najpopularniejszy</div>}
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.priceWrap}>
          <span className={styles.price}>{price}</span>
          <span className={styles.period}> zł / {period}</span>
        </div>
        <p className={styles.description}>{description}</p>
        <ul className={styles.features} role="list">
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
        <Button variant={highlighted ? "primary" : "secondary"} size="lg" className={styles.cta} onClick={onCtaClick}>
          {cta}
        </Button>
      </Card>
    </motion.div>
  );
}
