import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Русский без проблем · Gramática rusa interactiva",
  description:
    "Aprende ruso: los 6 casos, aspectos verbales НСВ/СВ, flashcards inteligentes con repetición espaciada, minijuegos de vocabulario, conjugación, ordenar oraciones y lectura. Todo con traducción al español.",
  keywords: [
    "ruso",
    "gramática rusa",
    "casos rusos",
    "НСВ СВ",
    "aprender ruso",
    "flashcards",
    "conjugación",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
