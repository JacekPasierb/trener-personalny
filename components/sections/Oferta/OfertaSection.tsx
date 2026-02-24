"use client";

import Section from "@/components/ui/Section/Section";
import PricingCard from "@/components/ui/PricingCard/PricingCard";
import { offerPackages } from "@/lib/content";
import styles from "./OfertaSection.module.css";

export default function OfertaSection() {
  return (
    <Section id="oferta" title="Wybierz pakiet" subtitle="Elastyczne pakiety dopasowane do Twoich celów i budżetu." variant="alt">
      <div className={styles.grid}>
        {offerPackages.map((pkg) => (
          <PricingCard
            key={pkg.id}
            name={pkg.name}
            price={pkg.price}
            period={pkg.period}
            description={pkg.description}
            features={pkg.features}
            cta={pkg.cta}
            highlighted={pkg.highlighted}
            onCtaClick={() => (window.location.href = "#kontakt")}
          />
        ))}
      </div>
    </Section>
  );
}
