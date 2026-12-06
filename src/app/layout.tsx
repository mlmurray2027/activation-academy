import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { ThemeSync } from "@/components/theme-sync";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Activation Academy — 100 Ways to Recognize Your Next",
    template: "%s · Activation Academy",
  },
  description:
    "A progressive lesson library from No Time to Waste. Recognize when it is time to move, then leave each lesson with one action for your next chapter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var p=location.pathname;if(p==='/eliminator'||p.indexOf('/eliminator/')===0){var t=localStorage.getItem('oe-theme')||'light';document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.classList.toggle('oe-contrast',t==='contrast');}}catch(e){}})();",
          }}
        />
        <ThemeSync />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
