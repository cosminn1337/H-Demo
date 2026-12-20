import type { Metadata } from "next";
import ChristmasExperience from "./ChristmasExperience";

export const metadata: Metadata = {
  title: "Petreceri de Crăciun 2026 | Hanu' Berarilor",
  description: "Descoperă pachetele de Crăciun 2026, meniurile festive și opțiunile de open bar la Hanu' Berarilor.",
};

export default function ChristmasOffersPage() {
  return <ChristmasExperience />;
}
