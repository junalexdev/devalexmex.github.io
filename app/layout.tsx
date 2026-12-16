import type { Metadata } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import SkipLink from "@/components/SkipLink";
import Analytics from "@/components/Analytics";
import LanguageSelector from "@/components/LanguageSelector";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description },
  twitter: { card: "summary_large_image" },
};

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
