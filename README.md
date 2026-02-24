# Landing page — Trener Personalny

Premium landing page dla trenera personalnego (koncepcja „Luxury Performance Studio”): Next.js 14+, TypeScript, CSS Modules, Framer Motion, dark/light mode.

## Wymagania

- Node.js 18+
- npm lub yarn

## Jak odpalić

```bash
# Z katalogu my-app
npm install
npm run dev
```

Aplikacja będzie dostępna pod **http://localhost:3000**.

## Jak zbudować

```bash
npm run build
npm start
```

Produkcja: `npm run build` → `npm start` (port 3000).

## Jak sprawdzić Lighthouse

1. Zbuduj wersję produkcyjną i uruchom serwer:
   ```bash
   npm run build
   npm start
   ```
2. Otwórz Chrome → DevTools (F12) → zakładka **Lighthouse**.
3. Wybierz kategorie: **Performance**, **Accessibility**, **Best Practices**, **SEO**.
4. Device: **Mobile** (zalecane) lub Desktop.
5. Kliknij **Analyze page load**.
6. Cel: **95+** w każdej kategorii.

Dodatkowo możesz:
- Użyć trybu **Incognito** (bez rozszerzeń).
- Sprawdzić stronę na **https** (np. deploy na Vercel) — HTTP/2 i brak mixed content pomagają.

## Struktura projektu

```
app/
  layout.tsx          # Root layout, fonty, metadata, ThemeProvider
  page.tsx            # Strona główna — kompozycja sekcji
  globals.css         # Tokeny (light/dark), grain, base
  api/contact/        # POST /api/contact — loguje payload, zwraca 200
components/
  ui/                 # Button, Section, Container, Card, Badge, Accordion, TestimonialCard, PricingCard
  sections/           # Navbar, Hero, SocialProof, Oferta, Metamorfozy, Process, Opinie, FAQ, Kontakt, Footer
lib/
  content.ts          # Wszystkie teksty i dane sekcji (mapowanie)
  theme.tsx           # ThemeProvider (dark/light), useTheme
  contactSchema.ts    # Zod schema + typ dla formularza
```

## Funkcjonalności

- **Smooth scroll** do sekcji (linki #oferta, #kontakt itd.).
- **Animacje** Framer Motion z szacunkiem do `prefers-reduced-motion`.
- **Formularz kontaktowy**: react-hook-form + zod, walidacja, POST do `/api/contact` (logowanie payloadu, brak zewnętrznych usług).
- **Dark / light mode**: toggle w navbarze, zapis w `localStorage`, skrypt w `<head>` ogranicza migotanie.
- **SEO**: metadata, OpenGraph, Twitter Cards, semantic HTML, alt na obrazkach.
- **A11y**: aria, focus states, kontrast, nawigacja klawiaturą.

## Placeholdery

- Hero: obrazek z `/public/delfin.png` (można podmienić na zdjęcie trenera / graf).
- Social proof: „Partner 1/2/3” — miejsce na logotypy.
- Metamorfozy: szare bloki „Przed / Po” — miejsce na zdjęcia.
- Mapa w Kontakt: blok „Mapa (placeholder)” — można wstawić iframe (Google Maps) lub komponent mapy.

## Favicon

Domyślny favicon Next.js. Aby dodać własny: umieść plik `favicon.ico` w `app/` lub skonfiguruj `metadata.icons` w `app/layout.tsx`.
