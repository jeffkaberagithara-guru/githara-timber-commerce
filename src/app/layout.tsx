import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Manrope } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Githara Timber Co. | Materials for things that last",
    template: "%s | Githara Timber Co.",
  },
  description:
    "A curated public showcase of timber and wood materials by Githara Timber Co. Portfolio demo — no real orders, payments, or personal-data collection.",
  applicationName: "Githara Timber Co.",
  keywords: [
    "timber",
    "wood materials",
    "Nairobi",
    "Kenya",
    "hardwood",
    "plywood",
    "architectural materials",
    "design showcase",
  ],
  openGraph: {
    title: "Githara Timber Co.",
    description: "Materials for things that last. A curated public product showcase.",
    type: "website",
    locale: "en_KE",
    siteName: "Githara Timber Co.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-KE"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${fraunces.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="bg-ivory text-ink min-h-full antialiased">
        <a
          href="#main-content"
          className="focus:bg-forest focus:text-ivory sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:px-4 focus:py-3"
        >
          Skip to main content
        </a>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
