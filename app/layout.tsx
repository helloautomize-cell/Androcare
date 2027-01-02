import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { IconSprite } from "@/components/icon-sprite";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileBar } from "@/components/mobile-bar";
import { DesktopQuickActions } from "@/components/desktop-quick-actions";
import { CookieNotice } from "@/components/cookie-notice";
import { GaLoader } from "@/components/ga-loader";
import { site } from "@/lib/site";
import "./globals.css";
import "./shell.css";
import { LeadClicks } from "@/components/lead-clicks";

const bricolage = localFont({
  src: [{ path: "./fonts/bricolage-grotesque-variable.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-bricolage",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const jakarta = localFont({
  src: [{ path: "./fonts/plus-jakarta-sans-variable.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const jetbrains = localFont({
  src: [{ path: "./fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.brand,
  title: `${site.brand} - Andrology and Men's Health Institute`,
  description: "Andrology, male fertility, sexual health and microsurgery care in Jubilee Hills, Hyderabad.",
  authors: [{ name: site.tradeName, url: site.url }],
  creator: site.tradeName,
  publisher: site.tradeName,
  category: "health",
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  openGraph: {
    type: "website",
    siteName: site.brand,
    locale: "en_IN",
    images: [{ url: "/og/index.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/images/brand/icon-192.png", type: "image/png" }],
    apple: [{ url: "/images/brand/icon-192.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B3A4A",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${bricolage.variable} ${instrument.variable} ${jakarta.variable} ${jetbrains.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add(\"js\")" }} />
        <a className="skip-link" href="#top">Skip to content</a>
        <IconSprite />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBar />
        <DesktopQuickActions />
        <CookieNotice />
        <GaLoader />
        <LeadClicks />
        <div className="cursor" id="cursor" aria-hidden="true" />
      </body>
    </html>
  );
}
