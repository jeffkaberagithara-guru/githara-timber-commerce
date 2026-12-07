import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Manrope } from "next/font/google";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Githara Timber Co. | Materials for things that last",
    template: "%s | Githara Timber Co.",
  },
  description:
    "Githara Timber Co. is a premium timber and wood-materials commerce platform for retail, trade and physical yard operations in Nairobi, Kenya.",
  applicationName: "Githara Timber Co.",
  keywords: [
    "timber",
    "wood materials",
    "Nairobi",
    "Kenya",
    "hardwood",
    "plywood",
    "construction timber",
    "trade timber",
  ],
  openGraph: {
    title: "Githara Timber Co.",
    description: "Materials for things that last.",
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
      className={`${manrope.variable} ${fraunces.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="bg-ivory text-ink min-h-full antialiased">
        <a
          href="#main-content"
          className="focus:bg-forest focus:text-ivory sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:px-4 focus:py-3"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
