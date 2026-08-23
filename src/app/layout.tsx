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
    default: "Rythamo | Developer, Creator & Tech Enthusiast",
    template: "%s | Rythamo",
  },
  description:
    "Rythamo (Rythamo 8055) — Full-stack developer, open-source contributor, and creative technologist. Explore projects, skills, and creative work by Rythamo.",
  keywords: [
    "Rythamo",
    "Rythamo 8055",
    "ry",
    "Rythamo developer",
    "Rythamo portfolio",
    "full stack developer",
    "web developer",
    "open source",
    "creative technologist",
    "Rythamo projects",
    "Rythamo GitHub",
  ],
  authors: [{ name: "Rythamo" }],
  creator: "Rythamo",
  publisher: "Rythamo",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Rythamo",
    title: "Rythamo | Developer, Creator & Tech Enthusiast",
    description:
      "Full-stack developer, open-source contributor, and creative technologist. Explore projects, skills, and creative work by Rythamo.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rythamo — Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rythamo | Developer, Creator & Tech Enthusiast",
    description:
      "Full-stack developer, open-source contributor, and creative technologist.",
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
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Rythamo",
              alternateName: ["Rythamo 8055", "ry"],
              url: siteUrl,
              jobTitle: "Full-Stack Developer",
              description:
                "Full-stack developer, open-source contributor, and creative technologist.",
              sameAs: ["https://github.com/rythamo"],
              knowsAbout: [
                "Web Development",
                "Full-Stack Development",
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Three.js",
                "Open Source",
              ],
            }),
          }}
        />
      </head>
      <body className="noise min-h-full flex flex-col">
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
