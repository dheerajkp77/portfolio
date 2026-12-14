import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dheeraj.digismartz.in"),
  title: "Dheeraj — Interactive Engineering Studio | React.js, Next.js & Node.js",
  description:
    "Interactive spatial engineering portfolio of Dheeraj (dheeraj.digismartz.in) — 4+ years building high-performance React.js, Next.js, TypeScript, and Node.js systems across 3,700+ production commits.",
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
    "Frontend Architect",
    "Interactive Developer Portfolio",
  ],
  authors: [{ name: "Dheeraj", url: "https://dheeraj.digismartz.in" }],
  openGraph: {
    title: "Dheeraj — Interactive Engineering Studio | React.js, Next.js & Node.js",
    description:
      "Explore interactive mini-apps, live Gantt OS, stack-to-project circuit explorer, and 20+ shipped systems.",
    url: "https://dheeraj.digismartz.in",
    siteName: "dheeraj.digismartz.in",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-sky-400/25 selection:text-sky-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
