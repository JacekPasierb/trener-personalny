# Checklista optymalizacji (Lighthouse 95+)

## Performance

| Co | Gdzie | Uwagi |
|----|--------|--------|
| Obrazki | `next/image` w Hero | Użyte w HeroSection; `priority` na hero, `sizes` ustawione. |
| Fonty | `next/font` (Syne, DM Sans) | W layout.tsx; `display: swap` zmniejsza CLS. |
| Animacje | Framer Motion + `useReducedMotion()` | Sekcje, karty, accordion — animacje wyłączane przy `prefers-reduced-motion`. |
| Tła | CSS (gradienty, blob, grain) | Brak ciężkich obrazów w tle; grain jako lekki SVG data-URL. |
| Third-party | Brak zewnętrznych skryptów/analytics | Dla 95+ można dodać analytics async / partytown później. |
| Dynamic import | Opcjonalnie | Kontakt mógłby być `dynamic()` jeśli formularz jest duży — obecnie nie jest konieczne. |

## Accessibility

| Co | Gdzie | Uwagi |
|----|--------|--------|
| Semantic HTML | Sekcje, nav, main, footer, article | Użyte nagłówki h1/h2/h3, listy, cite w opiniach. |
| ARIA | Navbar (aria-label, aria-expanded), Accordion (aria-controls, aria-expanded), przyciski slidera | Opisane etykiety i stany. |
| Focus | `:focus-visible` w globals.css, przyciski, linki, pola formularza | Widoczny outline (accent). |
| Kontrast | Zmienne --text-primary, --text-secondary, --accent na tle --bg-* | Ciemny/jasny motyw z czytelnym tekstem. |
| Formularz | label + id, aria-invalid, aria-describedby, role="alert" przy błędach | Pola z błędami mają opisy dla czytników. |
| Nawigacja klawiaturą | Linki i przyciski bez `tabIndex=-1` | Naturalna kolejność tab. |

## Best Practices

| Co | Gdzie | Uwagi |
|----|--------|--------|
| HTTPS | Na produkcji (Vercel etc.) | Lokalnie localhost jest OK. |
| Console | API /api/contact tylko `console.log` | Brak wrażliwych danych w logach w produkcji. |
| Obrazki | alt w Hero | Obecnie alt="" (dekoracja); przy prawdziwym zdjęciu — opisowy alt. |

## SEO

| Co | Gdzie | Uwagi |
|----|--------|--------|
| Title / description | `metadata` w layout.tsx | Tytuł i opis po polsku. |
| Open Graph / Twitter | layout.tsx | Ogólne OG i Twitter cards. |
| lang | `<html lang="pl">` | Ustawione. |
| Nagłówki | Jedno h1 (Hero), h2 na sekcje | Hierarchia zachowana. |
| robots | metadata.robots | index, follow. |
| Favicon | app/favicon.ico lub metadata.icons | Placeholder — można dodać własny. |

## Gdzie dopieścić po wdrożeniu

- Wstawić prawdziwe zdjęcia (hero, metamorfozy) i uzupełnić `alt`.
- Dodać favicon (np. w `app/` lub przez `metadata.icons`).
- Opcjonalnie: OG image (`metadata.openGraph.images`) — jeden obrazek 1200×630.
- Jeśli pojawią się skrypty zewnętrzne (analytics, chat): ładować async / z partytown.
- Mapę w Kontakt: iframe Google Maps lub komponent z dostawcą map (klucz API w env).
