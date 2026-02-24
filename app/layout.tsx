import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/lib/theme";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0e" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export const metadata: Metadata = {
  title: "Trener Personalny | Indywidualne plany treningowe i żywieniowe",
  description:
    "Buduj siłę, wytrzymałość i pewność siebie. Indywidualne plany treningowe i żywieniowe — wyniki krok po kroku. Umów trening.",
  keywords: ["trener personalny", "trening personalny", "dietetyk", "odchudzanie", "siłownia", "Warszawa"],
  authors: [{ name: "Trener Personalny" }],
  openGraph: {
    title: "Trener Personalny | Indywidualne plany treningowe i żywieniowe",
    description: "Buduj siłę, wytrzymałość i pewność siebie. Umów trening.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trener Personalny | Indywidualne plany treningowe",
    description: "Buduj siłę, wytrzymałość i pewność siebie. Umów trening.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=document.documentElement.getAttribute('data-theme')||localStorage.getItem('pt-landing-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia('(prefers-color-scheme:light)').matches){document.documentElement.setAttribute('data-theme','light');}else{document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
      </head>
      <body className={`${syne.variable} ${dmSans.variable} antialiased`}>
        <ThemeProvider>
          <div className="grain" aria-hidden="true" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
