import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://rythamo.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ryth — Developer",
    template: "%s — Ryth",
  },
  description:
    "Ryth (Rythamo 8055) — Full-stack developer building things for the web.",
  keywords: [
    "Ryth", "Rythamo", "Rythamo 8055", "Ry",
    "full stack developer", "web developer", "open source",
  ],
  authors: [{ name: "Ryth" }],
  creator: "Ryth",
  publisher: "Ryth",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Ryth",
    title: "Ryth — Developer",
    description: "Full-stack developer building things for the web.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Ryth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryth — Developer",
    description: "Full-stack developer building things for the web.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ryth",
              alternateName: ["Rythamo", "Rythamo 8055", "Ry"],
              url: siteUrl,
              jobTitle: "Full-Stack Developer",
              sameAs: ["https://github.com/rythamo"],
              knowsAbout: [
                "Web Development", "React", "Next.js",
                "TypeScript", "Node.js", "Three.js", "Open Source",
              ],
            }),
          }}
        />
      </head>
      <body className="noise min-h-screen flex flex-col">
        <div className="vignette" aria-hidden="true" />
        <LoadingScreen />
        <ScrollProgress />
        <CustomCursor />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
