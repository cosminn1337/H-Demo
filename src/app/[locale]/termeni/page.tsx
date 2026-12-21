import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";

export const metadata: Metadata = { title: "Termeni de utilizare | Hanu' Berarilor" };

export default function TermsPage() {
  return <InformationPage eyebrow="Informații pentru vizitatori" title="Termeni de utilizare" intro="Informațiile de pe site te ajută să descoperi restaurantele și să trimiți o solicitare. Confirmarea serviciilor se face direct cu locația aleasă." sections={[
    { title: "Meniuri și program", body: "Preparatele, prețurile, disponibilitatea și programul pot varia în funcție de restaurant și de zi. Verifică informațiile afișate pentru locația aleasă și confirmă detaliile direct cu echipa restaurantului." },
    { title: "Solicitări de rezervare", body: "Trimiterea unei solicitări nu reprezintă o rezervare confirmată. Rezervarea devine confirmată după ce locația răspunde și acceptă detaliile cererii." },
    { title: "Evenimente", body: "Estimările de buget sunt orientative. Oferta, capacitatea și disponibilitatea pentru evenimente se confirmă împreună cu coordonatorul locației." },
  ]} />;
}
