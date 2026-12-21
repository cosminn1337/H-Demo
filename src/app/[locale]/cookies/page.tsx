import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";

export const metadata: Metadata = { title: "Cookies și stocare locală | Hanu' Berarilor" };

export default function CookiesPage() {
  return <InformationPage eyebrow="Preferințe browser" title="Cookies și stocare locală" intro="Site-ul folosește stocarea locală a browserului pentru a reține limba selectată." sections={[
    { title: "Preferința RO/EN", body: "Valoarea hanu-berarilor-locale este salvată în localStorage. Aceasta nu este un cookie și este folosită doar pentru preferința de limbă." },
    { title: "Cookie-uri opționale", body: "Interfața actuală nu instalează cookie-uri de publicitate sau de analiză. Dacă vor fi adăugate astfel de instrumente, informațiile și opțiunile de consimțământ vor fi actualizate aici." },
    { title: "Control", body: "Poți șterge datele site-ului din setările browserului. După ștergerea preferinței salvate, limba implicită va fi româna." },
  ]} />;
}
