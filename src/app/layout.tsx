import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Katta Abhijeet — AI/ML & Software Engineer",
  description:
    "Portfolio of Katta Abhijeet: AI/ML systems, multi-agent LLM orchestration, computer vision, backend engineering, and Springer ICDECT-2026 research.",
  openGraph: {
    title: "Katta Abhijeet — AI/ML & Software Engineer",
    description:
      "I build working AI systems, backend services, and developer tools.",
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
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased text-slate-200">{children}</body>
    </html>
  );
}

