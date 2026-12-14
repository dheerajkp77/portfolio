import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dheeraj.digismartz.in"),
  title: "Dheeraj — Software Developer | React.js, Next.js & Node.js",
  description:
    "Portfolio of Dheeraj (dheeraj.digismartz.in) — Frontend-focused Software Developer with 4+ years of experience building scalable React.js, Next.js, TypeScript, and Node.js applications.",
  alternates: {
    canonical: "https://dheeraj.digismartz.in",
  },
  keywords: [
    "Dheeraj",
    "dheeraj.digismartz.in",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "Frontend Engineer",
    "Software Developer Portfolio",
  ],
  authors: [{ name: "Dheeraj", url: "https://dheeraj.digismartz.in" }],
  openGraph: {
    title: "Dheeraj — Software Developer | React.js, Next.js & Node.js",
    description:
      "4+ years building scalable React.js, Next.js, and Node.js applications across 20+ production projects.",
    url: "https://dheeraj.digismartz.in",
    siteName: "dheeraj.digismartz.in",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-blue-600/15 selection:text-blue-700">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
