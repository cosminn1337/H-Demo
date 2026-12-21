import type { Metadata } from "next";
import { Suspense } from "react";
import EventsExperience from "./EventsExperience";
import type { InquiryEventType } from "@/components/events/EventInquiryForm";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(
    locale,
    "/evenimente",
    {
      title: "Evenimente la Hanu' Berarilor | Nunți, botezuri și corporate",
      description: "Planifică nunți, botezuri și evenimente corporate în casele Hanu' Berarilor. Cere o ofertă adaptată locației și numărului de invitați.",
    },
    {
      title: "Events at Hanu' Berarilor | Weddings, Christenings & Corporate",
      description: "Plan weddings, christenings and corporate events in Hanu' Berarilor historic houses. Request a tailored offer for your location and guest count.",
    }
  );
}

type EventsPageProps = { searchParams: Promise<{ wpf347_23?: string | string[]; tip?: string | string[] }> };

export default function EventsPage(props: EventsPageProps) {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[50vh] max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-live="polite"><div className="h-10 w-72 animate-pulse rounded-lg bg-[#12261E]/10" /><div className="mt-8 h-96 animate-pulse rounded-2xl bg-white" /></div>}>
      <EventsContent {...props} />
    </Suspense>
  );
}

async function EventsContent({ searchParams }: EventsPageProps) {
  const params = await searchParams;
  const requested = Array.isArray(params.wpf347_23) ? params.wpf347_23[0] : params.wpf347_23 ?? (Array.isArray(params.tip) ? params.tip[0] : params.tip);
  const allowedTypes: InquiryEventType[] = ["Nuntă", "Botez", "Corporate", "Majorat", "Zi de naștere", "Cununie", "Aniversare", "Alt tip"];
  const initialEventType: InquiryEventType = allowedTypes.includes(requested as InquiryEventType) ? requested as InquiryEventType : "Corporate";
  return <EventsExperience initialEventType={initialEventType} />;
}
