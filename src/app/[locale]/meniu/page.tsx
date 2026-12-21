import type { Metadata } from "next";
import { MENU_ITEMS } from "@/data/menu";
import { MenuExperience } from "@/components/menu/MenuExperience";

export const metadata: Metadata = {
  title: "Meniu & Pairing | Hanu' Berarilor",
  description:
    "Explorează meniul Hanu' Berarilor cu filtre pe oraș (București și Cluj-Napoca), alergeni, opțiuni vegetariene/de post și recomandări de bere la halbă.",
};

export default function MenuPage() {
  return <MenuExperience items={MENU_ITEMS} />;
}
