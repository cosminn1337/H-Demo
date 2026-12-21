import Link from "next/link";
import { localePath } from "@/lib/locale-path";
import type { Locale } from "@/lib/locale-context";

interface InformationPageProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  intro: string;
  sections: Array<{ title: string; body: string }>;
}

export function InformationPage({ locale, eyebrow, title, intro, sections }: InformationPageProps) {
  const isEn = locale === "en";
  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="border-b border-[#12261E]/15 pb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">{eyebrow}</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#12261E]">{title}</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#12261E]/75">{intro}</p>
      </header>
      <div className="mt-8 space-y-4">
        {sections.map((section) => (
          <section key={section.title} className="rounded-2xl border border-[#12261E]/10 bg-white p-5 sm:p-6">
            <h2 className="font-serif text-xl font-semibold text-[#12261E]">{section.title}</h2>
            <p className="mt-2 text-sm leading-7 text-[#12261E]/75">{section.body}</p>
          </section>
        ))}
      </div>
      <p className="mt-8 rounded-xl bg-[#F1EBDD] p-4 text-xs leading-6 text-[#12261E]/75">
        {isEn ? "For questions or requests about this information, email " : "Pentru întrebări sau solicitări privind aceste informații, scrie la "}
        <a className="font-semibold text-amber-900 underline" href="mailto:office@citygrill.ro">office@citygrill.ro</a>.
      </p>
      <Link href={localePath(locale, "/")} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#12261E] px-5 text-sm font-semibold text-amber-300">{isEn ? "Back to the home page" : "Înapoi la pagina principală"}</Link>
    </main>
  );
}
