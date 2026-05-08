import type { Metadata } from "next";
import { Geist, Bebas_Neue } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: "WK 2026 Poster | Maak jouw gepersonaliseerde voetbalposter",
  description:
    "Genereer je eigen gepersonaliseerde WK Voetbal 2026 speelschema poster. Vul je naam in, kies je land en volg alle wedstrijden — digitaal of als print.",
  openGraph: {
    title: "WK 2026 Poster",
    description: "Maak jouw eigen WK 2026 speelschema poster",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${geist.variable} ${bebasNeue.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
