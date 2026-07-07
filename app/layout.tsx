import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import { mallConfig } from "@/data/mall";
import { generateThemeCSS } from "@/lib/theme";
import { AppFrame } from "@/components/layout/app-frame";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const displayFont = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${mallConfig.brand.fullName} — ${mallConfig.brand.tagline}`,
  description: `Офіційний застосунок ${mallConfig.brand.fullName}: магазини, акції, новини, навігація та парковка.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#111827",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themeCSS = generateThemeCSS(mallConfig);

  return (
    <html lang="uk" className={`${displayFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <head>
        <style id="mall-theme" dangerouslySetInnerHTML={{ __html: themeCSS }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=localStorage.getItem('gulliver-theme-mode');var d=m?m==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <AppFrame>{children}</AppFrame>
        <Toaster />
      </body>
    </html>
  );
}
