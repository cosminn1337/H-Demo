import type { Metadata } from "next";
import { InformationPage } from "@/components/legal/InformationPage";

export const metadata: Metadata = { title: "Sustenabilitate | Hanu' Berarilor" };

export default function SustainabilityPage() {
  return <InformationPage eyebrow="Grupul City Grill" title="Sustenabilitate" intro="Aici vor fi prezentate inițiativele de sustenabilitate ale restaurantelor Hanu' Berarilor, după validarea informațiilor de către echipa City Grill." sections={[
    { title: "Inițiative și rezultate", body: "Nu afișăm indicatori sau angajamente care nu au fost confirmați. Pentru informații actuale despre inițiativele grupului, contactează office@citygrill.ro." },
    { title: "Actualizări", body: "Pagina va include măsuri și rezultate concrete atunci când acestea sunt disponibile pentru publicare." },
  ]} />;
}
