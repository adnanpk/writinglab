import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, Newsreader, IBM_Plex_Sans_Arabic } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadUploadModal from "@/components/LeadUploadModal";
import StickyQuoteBar from "@/components/StickyQuoteBar";
import JsonLd from "@/components/JsonLd";
import { organizationLd } from "@/lib/schema";
import { SITE, INDEXABLE } from "@/lib/site";

const heading = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
// Arabic text: DIN Next Arabic (Regular 400, Medium 500, Bold 700, Black 900), supplied by the site owner (licence to be confirmed by them).
// IBM Plex Sans Arabic (free, OFL) stays as a fallback only.
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap", preload: false });
const din = localFont({
  src: [
    { path: "../fonts/DINNextArabic-Regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/DINNextArabic-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/DINNextArabic-Bold.otf", weight: "700", style: "normal" },
    { path: "../fonts/DINNextArabic-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-din", display: "swap", preload: false, // loads only when Arabic text is shown
});

// Saudi riyal sign (Unicode U+20C1). No other font here has the glyph yet, so this tiny face supplies just that character.
// Community font by emran-alhaddad (SIL OFL 1.1), based on the Saudi Central Bank's symbol; swap in the official SVG/font when you have it.
const riyal = localFont({
  src: "../fonts/SaudiRiyal.woff2", weight: "400", style: "normal", variable: "--font-riyal", display: "swap", preload: false,
  declarations: [{ prop: "unicode-range", value: "U+20C0-20C1" }, { prop: "size-adjust", value: "165%" }],
});

const TITLE = "Writing Lab | English Editing & Academic Writing by PhD-Qualified Editors";
const DESC = "Publication-ready English editing for research papers and theses. Native-speaker, PhD-qualified subject specialists, instant price calculator, tracked changes, NDA and a free sample edit.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s | Writing Lab" },
  description: DESC,
  applicationName: "Writing Lab",
  keywords: ["English editing", "academic editing", "manuscript editing", "thesis editing", "proofreading", "research paper writing", "تحرير لغوي", "تدقيق لغوي"],
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }, { url: "/icon-512.png", sizes: "512x512", type: "image/png" }], shortcut: "/favicon.svg", apple: "/apple-icon.png" },
  openGraph: { type: "website", siteName: "Writing Lab", title: TITLE, description: DESC, url: "/", locale: "en_US", alternateLocale: ["ar_SA"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  robots: INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true, "max-snippet": 0 } },
};
export const viewport: Viewport = {
  width: "device-width", initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F8F7F8" }, { media: "(prefers-color-scheme: dark)", color: "#110E24" }],
};

// Runs before paint: applies saved (or device-derived) theme, text size, accent and language - no flash.
const INIT = `(function(){try{var p=JSON.parse(localStorage.getItem('wl-prefs')||'{}');var d=document.documentElement;var th=p.theme||'auto';if(th==='auto')th=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.setAttribute('data-theme',th);d.setAttribute('data-fs',p.fs||'md');d.setAttribute('data-accent',p.accent||'violet');var l=p.lang;if(!l){var ls=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||'en'];l=ls.some(function(x){return /^ar/i.test(x)})?'ar':'en'}d.lang=l;d.dir=l==='ar'?'rtl':'ltr'}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" suppressHydrationWarning className={`${heading.variable} ${body.variable} ${serif.variable} ${arabic.variable} ${din.variable} ${riyal.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: INIT }} /></head>
      <body>
        <JsonLd data={organizationLd()} />
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <LeadUploadModal />
          <StickyQuoteBar />
        </Providers>
      </body>
    </html>
  );
}
