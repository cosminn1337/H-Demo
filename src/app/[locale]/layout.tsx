import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocaleProvider } from "@/lib/LocaleProvider";
import type { Locale } from "@/lib/locale-context";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

const VALID_LOCALES = new Set<Locale>(["ro", "en"]);

export function generateStaticParams() {
  return [{ locale: "ro" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    metadataBase: new URL("https://hanuberarilor.ro"),
    title: isEn
      ? "Hanu' Berarilor — Historic Breweries & Restaurants | Bucharest & Cluj-Napoca"
      : "Hanu' Berarilor — Berării Gastronomice | București & Cluj-Napoca",
    description: isEn
      ? "Discover Hanu' Berarilor historic houses, traditional Romanian menus, live music and seasonal offers. Book a table in Bucharest or Cluj-Napoca."
      : "Descoperă restaurantele Hanu' Berarilor, meniurile, programul și ofertele. Rezervă o masă în București sau Cluj-Napoca.",
    alternates: {
      canonical: `/${isEn ? "en" : "ro"}`,
      languages: {
        ro: "/ro",
        en: "/en",
      },
    },
    openGraph: {
      locale: isEn ? "en_US" : "ro_RO",
      type: "website",
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!VALID_LOCALES.has(locale as Locale)) notFound();

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF7F2] font-sans text-[#12261E] antialiased flex flex-col">
        <LocaleProvider initialLocale={locale as Locale}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
