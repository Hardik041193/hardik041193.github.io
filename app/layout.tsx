import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/data/profile";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  keywords: [
    "Hardik Patel",
    "Senior Full Stack Engineer",
    "Senior Frontend Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Laravel",
    "CakePHP",
    "Drupal",
    "WordPress",
    "Remote",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Hardik Patel | Senior Full Stack and Frontend Engineer",
    description:
      "9 years shipping production web applications. React, Next.js, TypeScript, Node.js, Laravel, CakePHP. Lead Developer, team of 7.",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/assets/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#0b1120" };

// Runs before first paint so the saved or system theme applies without a flash,
// and marks the document as JS-enabled so scroll reveals only hide content when they can show it.
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.setAttribute('data-theme',t)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
