import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ziyad Books - Buku Islami Terbaik",
    template: "%s | Ziyad Books",
  },
  description:
    "Temukan buku Islami terbaik untuk anak dan keluarga. Kualitas terbaik, harga terjangkau, dan pengiriman cepat.",
  keywords: [
    "buku islami",
    "buku anak islami",
    "ziyad books",
    "toko buku islami",
  ],
  openGraph: {
    title: "Ziyad Books",
    description: "Buku Islami terbaik untuk keluarga Muslim Indonesia",
    url: "https://ziyadbook-gsn.vercel.app/",
    siteName: "Ziyad Books",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-gray-800">
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6">
          {children}
        </main>
      </body>
    </html>
  );
}
