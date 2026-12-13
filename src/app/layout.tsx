import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://patapo.ai"),
  title: {
    default: "Patapo AI — Fractional Data Officer for Manufacturing",
    template: "%s · Patapo AI",
  },
  description:
    "Patapo AI automatically collects, cleans, analyzes and visualizes your production data to generate dashboards, KPI reports and AI-powered recommendations for manufacturing excellence.",
  keywords: [
    "Patapo AI",
    "Fractional Data Officer",
    "Manufacturing Intelligence",
    "OEE",
    "Production KPIs",
    "Industrial AI",
    "Smart Manufacturing",
    "MES",
    "ERP",
    "Data Analytics",
  ],
  authors: [{ name: "Patapo AI" }],
  creator: "Patapo AI",
  publisher: "Patapo AI",
  applicationName: "Patapo AI",
  keywords: ["Patapo AI", "Manufacturing Intelligence", "OEE", "Production KPIs", "Industrial AI"],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon.svg",
  },
  manifest: undefined,
  openGraph: {
    title: "Patapo AI — Turn Manufacturing Data into Intelligent Decisions",
    description:
      "Automatically collect, clean, analyze and visualize production data into dashboards, KPIs and AI-powered recommendations.",
    url: "https://patapo.ai",
    siteName: "Patapo AI",
    type: "website",
    locale: "en_US",
    alternateLocale: ["it_IT", "fr_FR"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patapo AI — Fractional Data Officer for Manufacturing",
    description:
      "Turn Manufacturing Data into Intelligent Decisions with AI-powered dashboards, KPIs and recommendations.",
  },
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
  alternates: {
    canonical: "https://patapo.ai",
    languages: {
      en: "https://patapo.ai",
      it: "https://patapo.ai",
      fr: "https://patapo.ai",
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1220" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
        <SonnerToaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
