import type { Metadata } from "next";
import { MENU_ITEMS } from "@/data/menu";
import { MenuExperience } from "@/components/menu/MenuExperience";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(
    locale,
    "/meniu",
    {
      title: "Meniu & Pairing | Hanu' Berarilor",
      description: "Explorează meniul Hanu' Berarilor cu filtre pe oraș (București și Cluj-Napoca), alergeni, opțiuni vegetariene/de post și recomandări de bere la halbă.",
    },
    {
      title: "Menu & Beer Pairing | Hanu' Berarilor",
      description: "Explore the Hanu' Berarilor menu with city filters (Bucharest & Cluj-Napoca), allergens, vegetarian/fasting options and draught beer pairings.",
    }
  );
}

export default function MenuPage() {
  return <MenuExperience items={MENU_ITEMS} />;
}
