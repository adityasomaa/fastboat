import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Inter, Playfair_Display, Caveat } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { I, ICON_SIZE } from "@/components/Icon";
import "./globals.css";
import { SiteNav } from "./nav";
import {
  BUSINESS,
  GA_MEASUREMENT_ID,
  LOCAL_BUSINESS_JSONLD,
  SITE_URL,
  TRIPADVISOR_URL,
  WA_GENERAL,
  WA_DISPLAY,
} from "./site";

const inter    = Inter({ subsets: ["latin"], variable: "--font-sans-loaded" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display-loaded" });
const caveat   = Caveat({ subsets: ["latin"], variable: "--font-script-loaded" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "My Day Gili | Fast Boat to Gili & Lombok from IDR 375K",
    template: "%s | My Day Gili",
  },
  description:
    "Book fast boat tickets from Bali to Gili Trawangan, Gili Air, Lombok & Nusa Penida. Day trips & Bali tours. 5★ rated on TripAdvisor. Trusted since 2017.",
  // Search Console ownership. It used to rest on a DNS TXT record alone, and
  // that record vanished when the domain's email moved to Forward Email, taking
  // verification with it. A meta tag ships with the site, so DNS edits can't
  // undo it.
  verification: { google: "sbqV8u1zN2cC6dxjiUHhyboYYgpncHKD1B1-hxbnKgM" },
};

const ACCENT: React.CSSProperties = {
  ["--ring" as string]: "#0a4290",
  ["--primary" as string]: "#0a4290",
  ["--primary-fg" as string]: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${caveat.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <div className="min-h-screen bg-white text-[#08265a]" style={ACCENT}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSONLD) }}
          />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--primary-fg)]"
          >
            Skip to content
          </a>

          <SiteNav />

          <main id="main">{children}</main>

          {/* Sticky WhatsApp button — required on every page (client brief) */}
          <a
            href={WA_GENERAL}
            aria-label="Chat with My Day Gili on WhatsApp"
            className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-105"
          >
            <I.message size={26} aria-hidden />
          </a>

          {/* Footer */}
          <footer className="bg-[#08265a] text-white">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
              <div className="md:col-span-2">
                <Image
                  src="/mydaygili/logo-white.png"
                  alt="My Day Gili — Fastboat and Bali Tour"
                  width={144}
                  height={70}
                  className="h-14 w-auto"
                />
                <p className="mt-3 max-w-sm text-sm text-white/70">
                  {BUSINESS.tagline}. Comfortable, safe crossings on real fast ferries —
                  trusted by travelers since {BUSINESS.since}.
                </p>
                <p className="mt-4 flex items-start gap-2 text-sm text-white/70">
                  <I.pin size={ICON_SIZE.sm} className="mt-0.5" aria-hidden />
                  {BUSINESS.location}
                </p>
                <a
                  href={TRIPADVISOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"
                >
                  <I.star size={ICON_SIZE.sm} className="fill-emerald-400 text-emerald-400" aria-hidden />
                  {BUSINESS.rating} / 5 on TripAdvisor · {BUSINESS.reviewCount} reviews
                </a>
              </div>
              <nav aria-label="Footer" className="text-sm">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9cc4ff]">
                  Explore
                </h3>
                <ul className="mt-3 space-y-2 text-white/85">
                  <li><Link href="/fast-boat-tickets" className="hover:text-white hover:underline">Fast Boat Tickets</Link></li>
                  <li><Link href="/day-trips" className="hover:text-white hover:underline">Gili & Nusa Penida Day Trips</Link></li>
                  <li><Link href="/bali-tours" className="hover:text-white hover:underline">Bali Tours & Transfer</Link></li>
                  <li><Link href="/blog" className="hover:text-white hover:underline">Travel Blog</Link></li>
                  <li><Link href="/contact" className="hover:text-white hover:underline">Contact</Link></li>
                </ul>
              </nav>
              <div className="text-sm">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9cc4ff]">
                  Book & Ask
                </h3>
                <p className="mt-3 inline-flex items-center gap-2 text-white/85">
                  <I.message size={ICON_SIZE.sm} aria-hidden />
                  WhatsApp {WA_DISPLAY}
                </p>
                <a
                  href={WA_GENERAL}
                  className="tap-target mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-bold text-white hover:brightness-95"
                >
                  <I.message size={ICON_SIZE.md} aria-hidden />
                  Chat with us
                </a>
              </div>
            </div>
            <div className="border-t border-white/10 px-4 py-6 text-center text-xs text-white/50 sm:px-6">
              © {new Date().getFullYear()} {BUSINESS.name} · {BUSINESS.location}
            </div>
          </footer>
        </div>
      </body>
      {/* Loads after hydration, so it never delays the hero */}
      {GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
    </html>
  );
}
