import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PT-Boek - Booking voor Personal Trainers",
  description: "Klanten boeken zelf. Pakketten bijhouden. Automatische herinneringen.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
