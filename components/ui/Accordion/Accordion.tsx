"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import styles from "./Accordion.module.css";

export interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
}

export default function Accordion({ items }: { items: readonly AccordionItemProps[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <div className={styles.accordion} role="region" aria-label="FAQ">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className={styles.item}>
            <button
              type="button"
              className={styles.trigger}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-${item.id}`}
              id={`accordion-trigger-${item.id}`}
            >
              <span>{item.question}</span>
              <span className={styles.icon} aria-hidden>
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              id={`accordion-${item.id}`}
              role="region"
              aria-labelledby={`accordion-trigger-${item.id}`}
              className={styles.panelWrap}
            >
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className={styles.panel}
                    initial={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className={styles.answer}>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
