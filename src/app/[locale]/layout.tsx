import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocaleProvider } from "@/lib/LocaleProvider";
import type { Locale } from "@/lib/locale-context";

const VALID_LOCALES = new Set<Locale>(["ro", "en"]);

export function generateStaticParams() {
  return [{ locale: "ro" }, { locale: "en" }];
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
