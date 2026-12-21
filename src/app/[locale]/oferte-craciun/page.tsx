import type { Metadata } from "next";
import ChristmasExperience from "./ChristmasExperience";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(
    locale,
    "/oferte-craciun",
    {
      title: "Petreceri de Crăciun 2026 | Hanu' Berarilor",
      description: "Descoperă pachetele de Crăciun 2026, meniurile festive și opțiunile de open bar la Hanu' Berarilor.",
    },
    {
      title: "Christmas Parties 2026 | Hanu' Berarilor",
      description: "Discover 2026 Christmas party packages, festive menus and open bar options at Hanu' Berarilor.",
    }
  );
}

export default function ChristmasOffersPage() {
  return <ChristmasExperience />;
}
