import type { Metadata } from "next";
import EventsExperience from "./EventsExperience";

export const metadata: Metadata = {
  title: "Evenimente la Hanu' Berarilor | Nunți, botezuri și corporate",
  description: "Planifică nunți, botezuri și evenimente corporate în casele Hanu' Berarilor. Cere o ofertă adaptată locației și numărului de invitați.",
};

export default function EventsPage() {
  return <EventsExperience />;
}
