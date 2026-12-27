import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import SkipLink from "@/components/SkipLink";
import Analytics from "@/components/Analytics";
import LanguageSelector from "@/components/LanguageSelector";
import { site } from "@/lib/site";
import "./globals.css";
import "./tema-azul.css"; // quita esta línea para volver al naranja

const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: "Alexander Atarama", url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "es_MX",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: site.about.photo ? [{ url: site.about.photo, width: 611, height: 611, alt: site.name }] : undefined,
  },
  twitter: { card: "summary", title: site.title, description: site.description },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
};

/** Color de la barra del navegador en el celular (azul de SoftHard México). */
export const viewport: Viewport = { themeColor: "#000f26" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SkipLink />
        <LanguageSelector targetId="main" />
        {children}
        <footer style={{ padding: "2rem 1rem", textAlign: "center", color: "rgba(0,0,0,.75)" }} className="smallText">
          {site.name} © {new Date().getFullYear()}
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
