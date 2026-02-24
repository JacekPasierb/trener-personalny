import Section from "@/components/ui/Section/Section";
import Accordion from "@/components/ui/Accordion/Accordion";
import { faqItems } from "@/lib/content";
import styles from "./FAQSection.module.css";

export default function FAQSection() {
  return (
    <Section
      id="faq"
      title="Najczęstsze pytania"
      subtitle="Odpowiedzi na pytania, które słyszę najczęściej."
      variant="alt"
    >
      <Accordion items={faqItems} />
    </Section>
  );
}
