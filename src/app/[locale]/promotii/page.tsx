import type { Metadata } from "next";
import PromotionsExperience from "./PromotionsExperience";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(
    locale,
    "/promotii",
    {
      title: "Promoții și oferte | Hanu' Berarilor",
      description: "Descoperă ofertele active, sezoniere și arhiva promoțiilor Hanu' Berarilor, filtrate după oraș.",
    },
    {
      title: "Promotions & Offers | Hanu' Berarilor",
      description: "Discover active, seasonal and archived Hanu' Berarilor offers, filtered by city.",
    }
  );
}

export default function PromotionsPage() {
  return <PromotionsExperience />;
}
