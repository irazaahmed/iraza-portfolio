import type { Metadata } from "next";
import { Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import ThemeProvider from "@/components/ThemeProvider";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/data/portfolio";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Nastaliq script for Urdu blog content - gives the Jameel Noori Nastaleeq look
// while staying free / web-optimized.
const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "700"],
  // Only Urdu blog pages need this font, so do not preload it site-wide.
  preload: false,
});

const title = "Ahmed Raza, AI & SEO Expert (irazaahmed) | Islamic Scholar";
const description =
  "Ahmed Raza (irazaahmed) is an AI & SEO expert in Karachi, Pakistan: Islamic Scholar, Agentic AI Developer, and SEO & Local SEO specialist. Founder of Cybrum Solutions and Team Lead Translation at Dawat-e-Islami.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Ahmed Raza",
    "irazaahmed",
    "Ahmed Raza AI & SEO expert",
    "Ahmed Raza AI",
    "Ahmed Raza SEO expert",
    "Ahmed Raza Local SEO",
    "Islamic Scholar",
    "Agentic AI Developer",
    "SEO expert",
    "Local SEO",
    "AEO",
    "GEO",
    "Cybrum Solutions",
  ],
  authors: [{ name: "Ahmed Raza", url: siteUrl }],
  creator: "Ahmed Raza",
  publisher: "Ahmed Raza",
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: "/" },
  verification: {
    google: "dB_ZqeUfYuOAQBFR8qYgWp43mN9teYMPgUkdUBXmNQI",
  },
  other: {
    "cybrum-verify": "e5494b7169428809cd5b20390b8c5f01",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Ahmed Raza (irazaahmed)",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@iraza_ahmed",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${nastaliq.variable} h-full`}>
      <body className="min-h-full antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <JsonLd />
        <Analytics />
      </body>
    </html>
  );
}
