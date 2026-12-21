import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { ADSENSE_CLIENT, adsEnabledFor } from "@/lib/ads";
import { CONTACT_EMAIL } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gomaltanow.com"),
  title: "GoMaltaNow | Malta Made Simple: Visit, Move and Live in Malta",
  description:
    "Practical guides for visiting, moving to and living in Malta: beaches, housing, jobs, residence permits, healthcare, banking and the latest official updates.",
  other: {
    "google-adsense-account": ADSENSE_CLIENT,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = (await headers()).get("x-locale") || "en";

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Traduzioni automatiche: utili ai lettori ma non indicizzate da Google */}
        {lang !== "en" && <meta name="robots" content="noindex, follow" />}
        {/* Tema chiaro/scuro: applicato prima che la pagina compaia, senza lampi */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
        {/* Google AdSense (sulle traduzioni solo se ADS_ON_TRANSLATIONS è true) */}
        {adsEnabledFor(lang) && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
      </head>

      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        {children}

        <div className="border-t border-white/10 bg-[#0B0D0F] text-sm text-white/55">
          <nav
            aria-label="Legal"
            className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 md:justify-end md:px-8"
          >
            <Link
              href="/about"
              className="transition hover:text-white"
            >
              About
            </Link>

            <Link
              href="/privacy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Advertising%20on%20GoMaltaNow`}
              className="transition hover:text-white"
            >
              Advertise with us
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="transition hover:text-white"
            >
              Contact
            </a>
          </nav>
        </div>

        <ThemeToggle />
        <LanguageSwitcher />

        {/* Cloudflare Web Analytics (visite reali) */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "e1a4cdf6dd884df4b4a0ef3ab241452c"}'
        />
      </body>
    </html>
  );
}
