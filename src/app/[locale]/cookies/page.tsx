import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";
import type { Locale } from "@/lib/locale-context";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Cookies | Hanu' Berarilor" : "Cookies și stocare locală | Hanu' Berarilor" };
}

export default async function CookiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale: Locale = localeParam === "en" ? "en" : "ro";
  const isEn = locale === "en";
  return <InformationPage locale={locale}
    eyebrow={isEn ? "Browser preferences" : "Preferințe browser"}
    title={isEn ? "Cookies" : "Cookies și stocare locală"}
    intro={isEn ? "The website uses the /ro and /en address prefixes to display the selected language; it does not save a language preference in browser storage." : "Site-ul folosește prefixele /ro și /en din adresă pentru a afișa limba selectată; nu salvează preferința de limbă în stocarea browserului."}
    sections={isEn ? [
      { title: "Romanian / English", body: "The language is selected through the /ro or /en section of the website address. This preference is not stored in localStorage or in a cookie." },
      { title: "Optional cookies", body: "The current interface does not set advertising or analytics cookies. If such tools are introduced, the information and consent options will be updated here." },
      { title: "Language controls", body: "Use the RO / EN switch in the navigation to change language. The selected language is reflected in the page address." },
    ] : [
      { title: "Preferința RO/EN", body: "Limba este selectată prin secțiunea /ro sau /en din adresa site-ului. Preferința nu este stocată în localStorage sau într-un cookie." },
      { title: "Cookie-uri opționale", body: "Interfața actuală nu instalează cookie-uri de publicitate sau de analiză. Dacă vor fi adăugate astfel de instrumente, informațiile și opțiunile de consimțământ vor fi actualizate aici." },
      { title: "Control", body: "Folosește comutatorul RO / EN din navigare pentru a schimba limba. Limba selectată este reflectată în adresa paginii." },
    ]} />;
}
