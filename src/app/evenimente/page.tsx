import type { Metadata } from "next";
import EventsExperience from "./EventsExperience";

export const metadata: Metadata = {
  title: "Evenimente la Hanu' Berarilor | Nunți, botezuri și corporate",
  description: "Planifică nunți, botezuri și evenimente corporate în casele Hanu' Berarilor. Cere o ofertă adaptată locației și numărului de invitați.",
};

type EventsPageProps = { searchParams: Promise<{ wpf347_23?: string | string[]; tip?: string | string[] }> };

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const params = await searchParams;
  const requested = Array.isArray(params.wpf347_23) ? params.wpf347_23[0] : params.wpf347_23 ?? (Array.isArray(params.tip) ? params.tip[0] : params.tip);
  const initialEventType = requested === "Nuntă" || requested === "Botez" || requested === "Corporate" ? requested : "Corporate";
  return <EventsExperience initialEventType={initialEventType} />;
}
