import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: `${portfolio.profile.name} — Software Engineer`,
  description: portfolio.profile.intro,
  keywords: [
    "Kanishk Kumar",
    "Software Engineer",
    "VIT Chennai",
    "RAG",
    "FastAPI",
    "Next.js",
    "GCP",
    "Docker",
    "Qdrant",
    "Portfolio",
  ],
  authors: [{ name: portfolio.profile.name, url: portfolio.profile.githubUrl }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolio.siteUrl,
    title: `${portfolio.profile.name} — Software Engineer`,
    description: portfolio.profile.headline,
    siteName: `${portfolio.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.profile.name} — Software Engineer`,
    description: portfolio.profile.headline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f4" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1c1c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
