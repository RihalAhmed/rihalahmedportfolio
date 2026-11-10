import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import siteConfig from "../../content/siteConfig.json";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

const bengali = Hind_Siliguri({
  subsets: ["bengali"],
  variable: "--font-bengali",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rihal.design"),
  title: {
    default: `${siteConfig.name} — ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.hero.pitch,
  keywords: [
    "Rihal Ahmed",
    "Web Designer",
    "Web Developer",
    "DevGrids Web Agency",
    "Next.js Developer",
    "Antigravity",
    "Custom Websites",
    "Design Technologist",
  ],
  authors: [{ name: siteConfig.name, url: "https://rihal.design" }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rihal.design",
    siteName: `${siteConfig.name} Portfolio & Journal`,
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.hero.pitch,
    images: [
      {
        url: "/images/hero-dark.webp",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.hero.pitch,
    images: ["/images/hero-dark.webp"],
    creator: "@rihalahmed",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Prevent dark/light flash per DESIGN.md Section 8
  const themeInitScript = `
    (function() {
      try {
        var stored = localStorage.getItem('theme');
        var theme = stored ? stored : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        document.documentElement.setAttribute('data-theme', theme);
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    })();
  `;

  // JSON-LD structured data for Person
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    description: siteConfig.bio,
    url: "https://rihal.design",
    sameAs: siteConfig.socials.map((s) => s.url),
    knowsAbout: [
      "Web Design",
      "Next.js",
      "React",
      "TypeScript",
      "Design Systems",
      "Antigravity AI",
    ],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${bengali.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-text selection:bg-accent selection:text-white relative">
        <ThemeProvider>
          <SmoothScroll>
            <CustomCursor />
            <div className="grain-overlay" />
            <Navbar />
            <main className="min-h-screen flex flex-col">{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}

