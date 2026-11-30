import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mr. Chawarma Angré — Le chawarma qui se fait attendre (et ça vaut le coup)",
  description:
    "Chawarma, sandwichs et jus frais à Angré, Abidjan. Pain chaud, viande marinée à la broche, sauce maison. Commande sur WhatsApp, retrait ou livraison.",
  openGraph: {
    title: "Mr. Chawarma Angré",
    description:
      "Chawarma à la broche, sauce maison, pain chaud. Angré, Abidjan. Commande sur WhatsApp.",
    locale: "fr_CI",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1410",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
