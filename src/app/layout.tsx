import type { Metadata } from "next";
import { Rosario, Sansita_Swashed } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import "./globals.css";

const sansita = Sansita_Swashed({
  variable: "--font-sansita",
  subsets: ["latin"],
});

const rosario = Rosario({
  variable: "--font-rosario",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mariel Kuncar",
  description: "Portfolio of Bolivian artist Mariel Kuncar",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sansita.variable} ${rosario.variable}`}>
      <body className="font-sans text-lg min-h-svh flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
