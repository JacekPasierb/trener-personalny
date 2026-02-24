"use client";

import Section from "@/components/ui/Section/Section";
import TestimonialCard from "@/components/ui/TestimonialCard/TestimonialCard";
import { testimonials } from "@/lib/content";
import styles from "./OpinieSection.module.css";

export default function OpinieSection() {
  return (
    <Section
      id="opinie"
      title="Co mówią klienci"
      subtitle="Opinie osób, które już zmieniły swoją formę i nawyki."
      variant="default"
    >
      <div className={styles.grid}>
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} quote={t.quote} author={t.author} role={t.role} />
        ))}
      </div>
    </Section>
  );
}
