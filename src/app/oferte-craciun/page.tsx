import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { EventInquiryForm } from "@/components/events/EventInquiryForm";

export const metadata: Metadata = {
  title: "Oferte de Crăciun | Hanu' Berarilor",
  description: "Solicită detalii despre mesele și evenimentele de Crăciun la Hanu' Berarilor.",
};

export default function ChristmasOffersPage() {
  return <>
    <PageHero eyebrow="Sărbători la Han · București & Cluj-Napoca" title="Oferte de Crăciun" description="Adună-i pe cei dragi sau echipa într-o casă cu istorie. Spune-ne ce planifici, iar locația aleasă îți va răspunde cu detalii și disponibilitate." actions={<a href="#solicitare" className="inline-flex min-h-11 items-center rounded-full bg-amber-500 px-5 text-xs font-bold uppercase tracking-wider text-[#12261E]">Solicită detalii</a>} />
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="grid gap-4 md:grid-cols-3" aria-label="Ocazii de sărbători">
        {[["Masa de Crăciun", "O întâlnire în familie, cu meniu și detalii stabilite direct cu locația."], ["Petrecere de echipă", "Alege Corporate pentru a include compania, CUI-ul și formatul evenimentului."], ["Eveniment privat", "Pentru grupuri, poți cere o ofertă adaptată numărului de invitați și casei preferate."]].map(([title, copy]) => <article key={title} className="rounded-2xl border border-[#12261E]/10 bg-white p-6"><span className="text-xs font-semibold uppercase tracking-widest text-amber-800">Crăciun la Han</span><h2 className="mt-3 font-serif text-2xl font-semibold text-[#12261E]">{title}</h2><p className="mt-2 text-sm leading-relaxed text-[#12261E]/70">{copy}</p></article>)}
      </section>
      <p className="mt-6 rounded-2xl border border-amber-700/20 bg-amber-50/70 p-4 text-sm leading-relaxed text-[#12261E]/75">Condițiile și meniurile pentru Crăciun se confirmă de către fiecare locație. Formularul de mai jos trimite o solicitare de ofertă; nu reprezintă o rezervare confirmată.</p>
      <div id="solicitare" className="mt-10 scroll-mt-24"><EventInquiryForm initialType="Nuntă" /></div>
      <Link href="/promotii" className="mt-6 inline-block text-sm font-semibold text-[#12261E] underline decoration-amber-600 underline-offset-4">Înapoi la promoții</Link>
    </main>
  </>;
}
