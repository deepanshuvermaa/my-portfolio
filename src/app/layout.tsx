import type { Metadata, Viewport } from "next";
import { Caveat, DM_Serif_Display, Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import Nav from "@/components/Nav";
import CursorPill from "@/components/CursorPill";
import Dock from "@/components/Dock";
import FocusLayer from "@/components/FocusLayer";
import CommandPalette from "@/components/CommandPalette";
import { SITE_URL, profile } from "@/data/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const dmSerif = DM_Serif_Display({ variable: "--font-dm-serif", subsets: ["latin"], weight: "400" });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["500", "600"] });

const description =
  "AI Engineer at Mivi and founder of Go2. I design, build and ship AI agents and software for Indian businesses, end to end, on my own.";

const homeTitle = `${profile.name} — AI Engineer at Mivi, founder of Go2`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: homeTitle, template: `%s — ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: profile.name,
    title: homeTitle,
    description,
  },
  twitter: { card: "summary_large_image", creator: "@Deepans695" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${dmSerif.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script src="https://pulse-analytics-production-8bfd.up.railway.app/t.js" data-id="emCudeZszASz" defer />
      </head>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[60] -translate-y-20 rounded-full opacity-0 focus-visible:opacity-100 bg-foreground px-4 py-2 text-sm text-background focus-visible:translate-y-0"
          >
            Skip to content
          </a>
          <Nav />
          {children}
          <FocusLayer />
          <Dock />
          <CommandPalette />
          <CursorPill />
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
