import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { NewYearRequestForm } from "@/components/events/NewYearRequestForm";
import { buildPageMetadata } from "@/lib/seo";
import { localePath } from "@/lib/locale-path";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(
    locale,
    "/promotii/revelion-2027",
    {
      title: "Revelion 2027 la Hanu' Berarilor | Uranus și Casa Oprea Soare",
      description: "Meniu festiv, open bar și program artistic pentru Revelion 2027 la Hanu' Berarilor Uranus și Casa Oprea Soare.",
    },
    {
      title: "New Year's Eve 2027 at Hanu' Berarilor | Uranus & Casa Oprea Soare",
      description: "Festive menu, open bar and live entertainment for New Year's Eve 2027 at Hanu' Berarilor Uranus and Casa Oprea Soare.",
    }
  );
}

const menu = [
  ["Gustare rece", "Premier Acte · rillettes de rață", "Premier Rôle · parfait de foie gras", "Belle Époque · balotină de curcan", "Cœur de Jardin · dovlecel și feta", "Haute Couture · mousse de păstrăv", "Cœur de Provence · tartă provensală", "Art de Vivre · hummus și avocado", "Belle Saison · pepene și prosciutto"],
  ["Pește", "Récital en Champagne · biban de mare, mousseline de somon și velouté de homar"],
  ["Friptură", "French Cancan · mușchi de vită sous vide și obraz de porc, cu garnituri și sos de vin"],
  ["Desert", "Grand Final · tort cu nucă, mousse de ciocolată și fructe de pădure"],
];

const menuEn = [
  ["Cold starters", "Premier Acte · duck rillettes", "Premier Rôle · foie gras parfait", "Belle Époque · turkey ballotin", "Cœur de Jardin · courgette and feta", "Haute Couture · trout mousse", "Cœur de Provence · Provençal tart", "Art de Vivre · hummus and avocado", "Belle Saison · melon and prosciutto"],
  ["Fish", "Récital en Champagne · sea bass, salmon mousseline and lobster velouté"],
  ["Roast", "French Cancan · sous-vide beef tenderloin and pork cheek, with sides and red wine sauce"],
  ["Dessert", "Grand Final · walnut cake, chocolate mousse and berries"],
];

const performances = [
  { place: "Casa Oprea Soare", acts: ["Valentin Albeșteanu & Taraf de Oraș", "Ștefan Alexandru Constantin", "Ana Maria Racu", "Cătălina Zoescu", "Ionuț Vlad", "DJ Alin", "Dansuri de Cabaret"], phone: "+40 723 600 386", email: "evenimente.hanuberarilor.soare@citygrill.ro", id: "oprea-soare" },
  { place: "Uranus", acts: ["Andrei Racu Band", "Ștefan Alexandru Constantin", "Ana Maria Racu", "Miruna Tavaș", "DJ", "Dansuri de Cabaret"], phone: "+40 724 327 136", email: "evenimente.hanuberarilor.uranus@citygrill.ro", id: "uranus" },
];

const ACTS_EN: Record<string, string> = {
  "Dansuri de Cabaret": "Cabaret dancers",
  DJ: "DJ",
};

export default async function NewYearsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const isEn = localeParam === "en";
  const localizedMenu = isEn ? menuEn : menu;
  return <>
    <PageHero eyebrow={isEn ? "31 December 2026 · Bucharest" : "31 decembrie 2026 · București"} title={isEn ? "New Year's Eve 2027 at the Han" : "Revelion 2027 la Han"} description={isEn ? "Life is a Cabaret. Welcome the new year with a festive menu, open bar, live music and cabaret dancing at Uranus or Casa Oprea Soare." : "Life is a Cabaret. Întâmpină noul an cu meniu festiv, open bar, muzică live și dansuri de cabaret la Uranus sau Casa Oprea Soare."} actions={<a href="#rezervare" className="inline-flex min-h-11 items-center rounded-full bg-amber-500 px-5 text-xs font-bold uppercase tracking-wider text-[#12261E]">{isEn ? "Book now" : "Rezervă acum"}</a>} detail={isEn ? "895 lei / person · 25% deposit · 10% off for groups of 15+" : "895 lei / persoană · avans 25% · grupuri de 15+ persoane: reducere 10%"} />
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section aria-label={isEn ? "Offer terms" : "Condiții ofertă"} className="grid gap-4 sm:grid-cols-3">
        {[["895 lei", isEn ? "price per person" : "preț per persoană"], ["25%", isEn ? "deposit to confirm; balance due by 20 December 2026" : "avans pentru confirmare; diferența până la 20 decembrie 2026"], ["-10%", isEn ? "for groups of at least 15 guests" : "pentru grupuri de minimum 15 persoane"]].map(([title, copy]) => <article key={title} className="rounded-2xl border border-[#12261E]/10 bg-white p-5"><p className="font-serif text-3xl font-semibold text-[#12261E]">{title}</p><p className="mt-2 text-sm text-[#12261E]/70">{copy}</p></article>)}</section>
      <section className="mt-12" aria-labelledby="ny-menu"><p className="text-xs font-semibold uppercase tracking-[.18em] text-amber-800">{isEn ? "Special menu" : "Meniu special"}</p><h2 id="ny-menu" className="mt-2 font-serif text-3xl font-semibold text-[#12261E]">{isEn ? "An evening in several acts" : "O seară în mai multe acte"}</h2><p className="mt-2 max-w-2xl text-sm text-[#12261E]/70">{isEn ? "The same New Year's Eve menu is available at both locations." : "Același meniu de Revelion este disponibil în ambele locații."}</p><div className="mt-6 grid gap-4 md:grid-cols-2">{localizedMenu.map(([title, ...items]) => <article key={title} className="rounded-2xl border border-[#12261E]/10 bg-white p-6"><h3 className="font-serif text-xl font-semibold text-[#12261E]">{title}</h3><ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#12261E]/75">{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
      <section className="mt-12 rounded-3xl bg-[#12261E] p-6 text-white sm:p-9"><p className="text-xs font-semibold uppercase tracking-[.18em] text-amber-300">Open bar</p><h2 className="mt-2 font-serif text-3xl font-semibold">{isEn ? "Wines, cocktails and a selection of spirits" : "Vinuri, cocktailuri și selecție de spirtoase"}</h2><p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75">{isEn ? "The package includes Gîrboiu wines, sparkling wine, whisky, gin, vodka, rum, liqueurs, Ursus beer, cocktails, long drinks and non-alcoholic alternatives." : "Pachetul include vinuri Gîrboiu, spumant, whisky, gin, vodka, rom, lichioruri, bere Ursus, cocktailuri, long drinks și alternative fără alcool."}</p><div className="mt-5 grid gap-4 sm:grid-cols-3">{[["Wine & Spirits", isEn ? "Șarbă, Bacanta, Fetească Neagră, Rhein Extra Brut, Johnnie Walker, Jack Daniel’s, Tanqueray and more." : "Șarbă, Bacanta, Fetească Neagră, Rhein Extra Brut, Johnnie Walker, Jack Daniel’s, Tanqueray și altele."], ["Cocktails", "Aperol Spritz, Hugo, Mojito, Cuba Libre, Disaronno Sour and long drinks."], [isEn ? "Non-alcoholic" : "Non-alcoolice", isEn ? "Tanqueray 0%, apple spritz, soft drinks, honey lemonade, coffee and water." : "Tanqueray 0%, spritz de mere, răcoritoare, limonadă cu miere, cafea și apă."]].map(([title, copy]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4"><h3 className="font-semibold text-amber-200">{title}</h3><p className="mt-2 text-xs leading-relaxed text-white/75">{copy}</p></div>)}</div><p className="mt-5 text-sm text-white/70">{isEn ? "Children up to 10: 390 lei · ages 10–18: 50% off the standard menu." : "Meniu copii până la 10 ani: 390 lei · adolescenți 10–18 ani: reducere 50% din meniul standard."}</p></section>
      <section className="mt-12" aria-labelledby="ny-shows"><p className="text-xs font-semibold uppercase tracking-[.18em] text-amber-800">{isEn ? "Live entertainment" : "Program artistic"}</p><h2 id="ny-shows" className="mt-2 font-serif text-3xl font-semibold text-[#12261E]">{isEn ? "Choose your stage for the evening" : "Alege scena serii"}</h2><div className="mt-6 grid gap-5 md:grid-cols-2">{performances.map((location) => <article key={location.id} className="rounded-2xl border border-[#12261E]/10 bg-white p-6"><h3 className="font-serif text-2xl font-semibold text-[#12261E]">{location.place}</h3><ul className="mt-4 space-y-2 text-sm text-[#12261E]/75">{location.acts.map((act) => <li key={act}>♪ {ACTS_EN[act] ?? act}</li>)}</ul><p className="mt-4 border-t border-[#12261E]/10 pt-4 text-xs text-[#12261E]/65">{isEn ? "Therme voucher raffle for guests." : "Tombolă cu vouchere Therme pentru oaspeți."}</p><p className="mt-3 text-xs">{location.phone} · {location.email}</p><a href={`mailto:${location.email}?subject=${encodeURIComponent(`${isEn ? "New Year's Eve 2027 booking" : "Rezervare Revelion 2027"} · ${location.place}`)}`} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#12261E] px-5 text-xs font-semibold text-amber-300">{isEn ? "Request a booking" : "Solicită rezervare"}</a></article>)}</div></section>
      <section id="rezervare" className="mt-12 scroll-mt-24 rounded-3xl border border-amber-700/20 bg-white p-6 sm:p-9"><p className="text-xs font-semibold uppercase tracking-[.18em] text-amber-800">{isEn ? "Request a booking" : "Solicită rezervare"}</p><h2 className="mt-2 font-serif text-3xl font-semibold text-[#12261E]">{isEn ? "Tell us how many places you need" : "Spune-ne câte locuri dorești"}</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#12261E]/70">{isEn ? "Prepare a request for your chosen location. The team will confirm availability and payment details. This offer cannot be combined with other offers. If cancelled, the deposit is fully refunded as OUT4FOOD points." : "Completează mesajul pentru locația aleasă. Echipa va confirma disponibilitatea și pașii de plată. Oferta nu se cumulează cu alte oferte. În caz de anulare, avansul se restituie integral sub formă de puncte OUT4FOOD."}</p><div className="mt-6 grid gap-4 md:grid-cols-2">{performances.map((location) => <NewYearRequestForm key={location.id} location={location.place} email={location.email} />)}</div><Link href={localePath(isEn ? "en" : "ro", "/promotii")} className="mt-6 inline-block text-sm font-semibold text-[#12261E] underline decoration-amber-600 underline-offset-4">{isEn ? "Back to all promotions" : "Înapoi la toate promoțiile"}</Link></section>
    </main>
  </>;
}
