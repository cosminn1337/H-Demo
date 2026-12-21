import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocaleProvider } from "@/lib/LocaleProvider";
import type { Locale } from "@/lib/locale-context";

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
  };
}

async function LocaleValidator({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!VALID_LOCALES.has(locale as Locale)) {
    notFound();
  }
  return null;
}

export default function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  return (
    <LocaleProvider>
      <Suspense fallback={null}>
        <LocaleValidator params={params} />
      </Suspense>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </LocaleProvider>
  );
}
