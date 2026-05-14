import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "AI in Sanskrit & Pāṇini's Grammar — Explainable NLP",
  description: "Using Pāṇini's rule-based Sanskrit grammar to improve interpretability and reduce ambiguity in NLP pipelines. Ancient Indian Knowledge Systems inspiring modern explainable AI.",
  keywords: ["Sanskrit", "Pāṇini", "explainable AI", "NLP", "interpretability", "ambiguity resolution", "Indian Knowledge Systems", "computational linguistics"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased min-h-screen`} style={{ backgroundColor: '#060612', color: '#f0f0f0' }}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
