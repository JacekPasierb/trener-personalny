/**
 * Zawartość sekcji landing page – trener personalny.
 * Mapowanie do komponentów bez powielania tekstów w JSX.
 */

export const navLinks = [
  { href: "#oferta", label: "Oferta" },
  { href: "#metamorfozy", label: "Metamorfozy" },
  { href: "#jak-pracuje", label: "Jak pracuję" },
  { href: "#opinie", label: "Opinie" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const hero = {
  badge: "Trener personalny",
  headline: "Twoja forma. Twoja dyscyplina. Twoje wyniki.",
  subline:
    "Indywidualne plany treningowe i żywieniowe. Buduj siłę, wytrzymałość i pewność siebie — krok po kroku.",
  ctaPrimary: "Umów trening",
  ctaSecondary: "Zobacz metamorfozy",
} as const;

export const socialProof = {
  numbers: [
    { value: "500+", label: "Zadowolonych klientów" },
    { value: "8", label: "Lat doświadczenia" },
    { value: "98%", label: "Rekomendacji" },
  ],
  logos: ["Partner 1", "Partner 2", "Partner 3"], // placeholdery – można podmienić na <img>
} as const;

export const offerPackages = [
  {
    id: "start",
    name: "Start",
    price: "199",
    period: "msc",
    description: "Idealny na początek drogi. Podstawowy plan i cotygodniowy kontakt.",
    features: [
      "4 treningi w miesiącu",
      "Plan żywieniowy",
      "Dostęp do grupy",
      "Cotygodniowy check-in",
    ],
    cta: "Wybierz Start",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "399",
    period: "msc",
    description: "Najpopularniejszy wybór. Pełne wsparcie i regularne spotkania.",
    features: [
      "8 treningów w miesiącu",
      "Indywidualny plan żywieniowy",
      "Analiza składu ciała",
      "Spotkania co 2 tygodnie",
      "Wsparcie 24/7",
    ],
    cta: "Wybierz Pro",
    highlighted: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: "699",
    period: "msc",
    description: "Maksymalna personalizacja i priorytetowy dostęp.",
    features: [
      "16 treningów w miesiącu",
      "Pełna opieka dietetyczna",
      "Treningi w twoim domu",
      "Dedykowany koordynator",
      "Priorytetowy kalendarz",
    ],
    cta: "Wybierz Elite",
    highlighted: false,
  },
] as const;

export const metamorfozyItems = [
  { id: "1", name: "Karolina", beforeLabel: "Przed", afterLabel: "Po", duration: "6 miesięcy" },
  { id: "2", name: "Michał", beforeLabel: "Przed", afterLabel: "Po", duration: "4 miesiące" },
  { id: "3", name: "Anna", beforeLabel: "Przed", afterLabel: "Po", duration: "8 miesięcy" },
] as const;

export const processSteps = [
  {
    step: 1,
    title: "Rozmowa i cel",
    description: "Poznaję Cię, Twoje nawyki i realny cel. Ustalamy mierzalne efekty i ramy czasowe.",
  },
  {
    step: 2,
    title: "Plan działania",
    description: "Przygotowuję spersonalizowany plan treningowy i żywieniowy dopasowany do Twojego trybu życia.",
  },
  {
    step: 3,
    title: "Wdrożenie",
    description: "Zaczynamy treningi — na siłowni, w plenerze lub u Ciebie. Dostosowuję intensywność na bieżąco.",
  },
  {
    step: 4,
    title: "Ewaluacja",
    description: "Regularnie sprawdzamy postępy, skład ciała i samopoczucie. Plan ewoluuje razem z Tobą.",
  },
] as const;

export const testimonials = [
  {
    id: "1",
    quote:
      "Po pół roku współpracy schudłem 12 kg i w końcu czuję się pewnie na siłowni. Polecam każdemu.",
    author: "Michał K.",
    role: "Klient pakietu Pro",
  },
  {
    id: "2",
    quote:
      "Nie tylko forma — zmienił się mój sposób myślenia o jedzeniu i ruchu. Profesjonalizm na najwyższym poziomie.",
    author: "Anna W.",
    role: "Klientka pakietu Elite",
  },
  {
    id: "3",
    quote:
      "Pierwszy trener, u którego wytrwałam dłużej niż miesiąc. Indywidualne podejście robi różnicę.",
    author: "Karolina M.",
    role: "Klientka pakietu Start",
  },
] as const;

export const faqItems = [
  {
    id: "1",
    question: "Czy muszę mieć doświadczenie na siłowni?",
    answer:
      "Nie. Pracuję z osobami na każdym poziomie — od zupełnych początkujących po zaawansowanych. Plan zawsze dopasowuję do Twoich możliwości.",
  },
  {
    id: "2",
    question: "Gdzie odbywają się treningi?",
    answer:
      "Treningi mogą odbywać się na siłowni (współpracuję z kilkoma obiektami), w plenerze lub u Ciebie w domu — w zależności od pakietu i preferencji.",
  },
  {
    id: "3",
    question: "Czy plan żywieniowy jest obowiązkowy?",
    answer:
      "Nie jest obowiązkowy, ale bardzo go rekomenduję — odżywianie to ok. 70% sukcesu. W pakiecie Start jest podstawowy plan, w Pro i Elite — pełna personalizacja.",
  },
  {
    id: "4",
    question: "Jak długo trwa współpraca?",
    answer:
      "Minimalny okres to zwykle 3 miesiące — tyle potrzeba, żeby zobaczyć realne efekty. Współpracę można przedłużać bez zobowiązań.",
  },
] as const;

export const contact = {
  title: "Skontaktuj się",
  subtitle: "Opowiedz o swoim celu — odpiszę w ciągu 24 godzin.",
  email: "kontakt@trenerpersonalny.pl",
  phone: "+48 123 456 789",
  address: "ul. Przykładowa 1, 00-001 Warszawa",
  formSuccess: "Dziękuję! Wiadomość została wysłana. Odpowiem wkrótce.",
  formError: "Coś poszło nie tak. Spróbuj ponownie lub napisz na adres e-mail.",
} as const;

export const footer = {
  tagline: "Twój trener personalny — wyniki, dyscyplina, pewność siebie.",
  legal: "© 2026 Trener Personalny. Wszystkie prawa zastrzeżone.",
  links: [
    { href: "#oferta", label: "Oferta" },
    { href: "#faq", label: "FAQ" },
    { href: "#kontakt", label: "Kontakt" },
  ],
} as const;
