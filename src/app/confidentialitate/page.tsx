import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";

export const metadata: Metadata = { title: "Confidențialitate | Hanu' Berarilor" };

export default function PrivacyPage() {
  return <InformationPage eyebrow="Date personale" title="Confidențialitate" intro="Această pagină descrie pe scurt ce face interfața actuală atunci când navighezi și pregătești o cerere de rezervare." sections={[
    { title: "Cererea de rezervare", body: "Formularul pregătește un mesaj către adresa locației și îți oferă opțiunea să îl deschizi în aplicația de email sau să copiezi detaliile. Site-ul nu transmite cererea către un server și nu o stochează; mesajul pleacă doar dacă alegi să îl trimiți din aplicația ta." },
    { title: "Preferința de limbă", body: "Alegerea limbii română/engleză este salvată în stocarea locală a browserului, ca să fie păstrată la următoarea vizită. Poți șterge această preferință din setările browserului." },
    { title: "Solicitări", body: "Pentru întrebări despre date personale sau pentru o solicitare, contactează City Grill la office@citygrill.ro." },
  ]} />;
}
