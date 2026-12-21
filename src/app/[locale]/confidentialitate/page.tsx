import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";
import type { Locale } from "@/lib/locale-context";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Privacy | Hanu' Berarilor" : "Confidențialitate | Hanu' Berarilor" };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale: Locale = localeParam === "en" ? "en" : "ro";
  const isEn = locale === "en";
  return <InformationPage locale={locale}
    eyebrow={isEn ? "Personal data" : "Date personale"}
    title={isEn ? "Privacy" : "Confidențialitate"}
    intro={isEn ? "This page summarises how the current website handles information when you browse and prepare a reservation request." : "Această pagină descrie pe scurt ce face interfața actuală atunci când navighezi și pregătești o cerere de rezervare."}
    sections={isEn ? [
      { title: "Reservation requests", body: "The form prepares a message to the selected location and lets you open it in your email app or copy its details. The website does not send the request to a server or store it; the message is sent only if you choose to send it from your email app." },
      { title: "Language", body: "The selected language is indicated by the /ro or /en section of the website address. The site does not store this preference in your browser." },
      { title: "Contact", body: "For questions about personal data or to make a request, contact City Grill at office@citygrill.ro." },
    ] : [
      { title: "Cererea de rezervare", body: "Formularul pregătește un mesaj către adresa locației și îți oferă opțiunea să îl deschizi în aplicația de email sau să copiezi detaliile. Site-ul nu transmite cererea către un server și nu o stochează; mesajul pleacă doar dacă alegi să îl trimiți din aplicația ta." },
      { title: "Preferința de limbă", body: "Limba selectată este indicată de secțiunea /ro sau /en din adresa site-ului. Site-ul nu salvează această preferință în browser." },
      { title: "Solicitări", body: "Pentru întrebări despre date personale sau pentru o solicitare, contactează City Grill la office@citygrill.ro." },
    ]} />;
}
