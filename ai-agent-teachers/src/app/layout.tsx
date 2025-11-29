import type { Metadata } from "next";
import { Baloo_2, Work_Sans } from "next/font/google";
import "./globals.css";

const display = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const primary = Work_Sans({
  subsets: ["latin"],
  variable: "--font-primary",
});

export const metadata: Metadata = {
  title: "Nandini | Creative AI for Primary Teachers",
  description:
    "Nandini is an AI copilot that helps Indian primary teachers craft joyful lesson sparks, visual stories, and children's ebooks in minutes.",
  keywords: [
    "AI for teachers",
    "Indian education",
    "Primary school resources",
    "Lesson planning",
    "Creative storytelling",
  ],
  openGraph: {
    title: "Nandini – Creative AI Partner for Indian Primary Teachers",
    description:
      "Generate unique lesson sparks, visual stories, and printable kids ebooks tailored to your classroom.",
    url: "https://agentic-9234246a.vercel.app",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${primary.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
