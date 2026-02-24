import Link from "next/link";
import { footer } from "@/lib/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <p className={styles.tagline}>{footer.tagline}</p>
        <nav className={styles.nav} aria-label="Stopka">
          <ul className={styles.links}>
            {footer.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.legal}>{footer.legal}</p>
      </div>
    </footer>
  );
}
