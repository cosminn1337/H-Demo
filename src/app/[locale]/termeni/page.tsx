import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";
import type { Locale } from "@/lib/locale-context";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Terms of Use | Hanu' Berarilor" : "Termeni de utilizare | Hanu' Berarilor" };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale: Locale = localeParam === "en" ? "en" : "ro";
  const isEn = locale === "en";
  return <InformationPage locale={locale}
    eyebrow={isEn ? "Visitor information" : "Informații pentru vizitatori"}
    title={isEn ? "Terms of Use" : "Termeni de utilizare"}
    intro={isEn ? "This website helps you discover our restaurants and submit an inquiry. Services are confirmed directly with the location you choose." : "Informațiile de pe site te ajută să descoperi restaurantele și să trimiți o solicitare. Confirmarea serviciilor se face direct cu locația aleasă."}
    sections={isEn ? [
      { title: "Menus and opening hours", body: "Dishes, prices, availability and opening hours may vary by restaurant and date. Check the information for your chosen location and confirm details directly with its team." },
      { title: "Reservation requests", body: "Submitting a request does not constitute a confirmed reservation. A reservation is confirmed only after the location replies and accepts the request details." },
      { title: "Events", body: "Budget estimates are indicative. Event offers, capacity and availability are confirmed with the venue coordinator." },
    ] : [
      { title: "Meniuri și program", body: "Preparatele, prețurile, disponibilitatea și programul pot varia în funcție de restaurant și de zi. Verifică informațiile afișate pentru locația aleasă și confirmă detaliile direct cu echipa restaurantului." },
      { title: "Solicitări de rezervare", body: "Trimiterea unei solicitări nu reprezintă o rezervare confirmată. Rezervarea devine confirmată după ce locația răspunde și acceptă detaliile cererii." },
      { title: "Evenimente", body: "Estimările de buget sunt orientative. Oferta, capacitatea și disponibilitatea pentru evenimente se confirmă împreună cu coordonatorul locației." },
    ]} />;
}
