import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";
import type { Locale } from "@/lib/locale-context";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Sustainability | Hanu' Berarilor" : "Sustenabilitate | Hanu' Berarilor" };
}

export default async function SustainabilityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale: Locale = localeParam === "en" ? "en" : "ro";
  const isEn = locale === "en";
  return <InformationPage locale={locale}
    eyebrow={isEn ? "City Grill Group" : "Grupul City Grill"}
    title={isEn ? "Sustainability" : "Sustenabilitate"}
    intro={isEn ? "This page will present Hanu' Berarilor sustainability initiatives after the information has been verified by the City Grill team." : "Aici vor fi prezentate inițiativele de sustenabilitate ale restaurantelor Hanu' Berarilor, după validarea informațiilor de către echipa City Grill."}
    sections={isEn ? [
      { title: "Initiatives and results", body: "We do not publish unverified metrics or commitments. For current information about the group's initiatives, contact office@citygrill.ro." },
      { title: "Updates", body: "The page will include specific measures and results when they are available for publication." },
    ] : [
      { title: "Inițiative și rezultate", body: "Nu afișăm indicatori sau angajamente care nu au fost confirmați. Pentru informații actuale despre inițiativele grupului, contactează office@citygrill.ro." },
      { title: "Actualizări", body: "Pagina va include măsuri și rezultate concrete atunci când acestea sunt disponibile pentru publicare." },
    ]} />;
}
