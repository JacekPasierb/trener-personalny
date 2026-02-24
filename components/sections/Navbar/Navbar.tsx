"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/lib/theme";
import Button from "@/components/ui/Button/Button";
import { navLinks } from "@/lib/content";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      role="banner"
    >
      <div className={styles.inner}>
        <Link href="#" className={styles.logo} aria-label="Strona główna">
          <span className={styles.logoText}>Trener</span>
          <span className={styles.logoAccent}>Personalny</span>
        </Link>

        <nav className={styles.nav} aria-label="Główne nawigacja">
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={styles.link}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={toggleTheme}
            className={styles.themeToggle}
            aria-label={theme === "dark" ? "Włącz tryb jasny" : "Włącz tryb ciemny"}
            title={theme === "dark" ? "Tryb jasny" : "Tryb ciemny"}
          >
            {theme === "dark" ? (
              <span className={styles.sun} aria-hidden>☀</span>
            ) : (
              <span className={styles.moon} aria-hidden>☽</span>
            )}
          </button>
          <Button as="a" href="#kontakt" variant="primary" size="sm" className={styles.cta}>
            Umów trening
          </Button>
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label="Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={mobileOpen ? styles.open : ""} />
          <span className={mobileOpen ? styles.open : ""} />
          <span className={mobileOpen ? styles.open : ""} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileOpen : ""}`}
        aria-hidden={!mobileOpen}
      >
        <ul className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={styles.link}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Button as="a" href="#kontakt" variant="primary" onClick={() => setMobileOpen(false)}>
              Umów trening
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
