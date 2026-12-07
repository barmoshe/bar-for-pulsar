import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans_Hebrew,
  Instrument_Serif,
  Noto_Serif_Hebrew,
} from "next/font/google";
import "@/src/marketing/pulsar/marketing-base.css";
import "@/src/marketing/pulsar/pulsar.css";

// PulsarERP's own type system (site.pulsarerp.com/assets/fonts, read 07/12):
// Noto Serif Hebrew for headlines, Instrument Serif for the Latin words inside
// them, IBM Plex Sans Hebrew for text, IBM Plex Mono for short Latin labels.
// All four are SIL OFL and on Google Fonts.
const serifHe = Noto_Serif_Hebrew({
  subsets: ["hebrew", "latin"],
  variable: "--font-serif-he",
  display: "swap",
});
const latin = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-latin",
  display: "swap",
});
const sansHe = IBM_Plex_Sans_Hebrew({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans-he",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Canonical deploy origin (resolves OG/twitter image URLs). Reslugs with the site.
  metadataBase: new URL("https://bar-for-pulsar.vercel.app"),
  title: "בר משה, בשביל PulsarERP",
  description:
    "בילדר AI ומפתח Full-stack. עמוד אחד בשביל PulsarERP, בעקבות הפוסט של שמעון כחלון.",
  // Private application page, never index it.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ec",
};

// Picks the saved theme before first paint, so a dark-mode visitor never sees a
// light frame (the same reason Pulsar's own head script exists).
const THEME_BOOT = `try{var t=localStorage.getItem("bfp.theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="he"
      dir="rtl"
      suppressHydrationWarning
      className={`${serifHe.variable} ${latin.variable} ${sansHe.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>
        {/* Visit beacon: reports one hit per session to the bar-for-companies
            gallery. data-bar-for-id is re-slugged by new-bar-for.mjs. */}
        <Script
          src="https://bar-for-companies.vercel.app/track.js"
          data-bar-for-id="pulsar"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
