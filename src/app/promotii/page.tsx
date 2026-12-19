import type { Metadata } from "next";
import PromotionsExperience from "./PromotionsExperience";

export const metadata: Metadata = {
  title: "Promoții și oferte | Hanu' Berarilor",
  description: "Descoperă ofertele active, sezoniere și arhiva promoțiilor Hanu' Berarilor, filtrate după oraș.",
};

export default function PromotionsPage() {
  return <PromotionsExperience />;
}
