import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/data/locations";
import { MENU_ITEMS } from "@/data/menu";
import { PROMOTIONS } from "@/data/promotions";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { HomeLocationCard } from "@/components/locations/HomeLocationCard";
import { Icon } from "@/components/ui/Icon";
import { AdaptiveHeroStatus } from "@/components/ui/AdaptiveHeroStatus";
import { GroupMealConfigurator } from "@/components/menu/GroupMealConfigurator";
import { UpcomingArtisticShows } from "@/components/events/UpcomingArtisticShows";

export const metadata: Metadata = {
  title: "Hanu' Berarilor — Berării Gastronomice | București & Cluj-Napoca",
  description:
    "Descoperă cele patru case Hanu' Berarilor, explorează meniurile și rezervă o masă în București sau Cluj-Napoca.",
};

export default function HomePage() {
  const breakfastLocationIds = LOCATIONS.filter((location) => MENU_ITEMS.some((item) => item.category === "Mic dejun" && item.locationIds?.includes(location.id))).map((location) => location.id);
  const featuredMenu = MENU_ITEMS
    .filter((item) => item.locationIds?.includes("uranus") && (item.tags.includes("Recomandarea Bucătarului") || item.tags.includes("Pentru 2+ persoane") || item.beerPairing))
    .sort((a, b) => Number(Boolean(b.tags.includes("Recomandarea Bucătarului"))) - Number(Boolean(a.tags.includes("Recomandarea Bucătarului"))))
    .slice(0, 4);
  const featuredPromotions = PROMOTIONS.filter(
    (promo) => promo.status === "active" || promo.status === "seasonal"
  ).slice(0, 3);

  return (
    <div className="space-y-24 pb-24">
      {/* 1. Hero */}
      <section className="relative isolate min-h-[650px] overflow-hidden bg-[#12261E] text-[#FAF7F2] sm:min-h-[730px]">
        <div className="absolute inset-0 -z-20"><ImageWithFallback src="https://hanuberarilor.ro/wp-content/uploads/2024/01/slider-homebar2.png" alt="Interiorul istoric Hanu' Berarilor" priority sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1712]/95 via-[#0B1712]/75 to-[#0B1712]/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B1712]/70 via-transparent to-[#0B1712]/10" />
        <div className="mx-auto flex min-h-[650px] max-w-7xl flex-col justify-center px-5 py-20 sm:min-h-[730px] sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-300">
              <span className="h-px w-9 bg-amber-400" /> Din 1914 · București & Cluj-Napoca
            </p>
            <h1 className="mt-7 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Locul unde <em className="font-normal text-amber-300">poveștile</em> se spun la masă.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              Case cu istorie, bucate românești și bere rece la halbă. Te așteptăm să trăiești gustul ospitalității adevărate.
            </p>
            <AdaptiveHeroStatus breakfastLocationIds={breakfastLocationIds} />
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/rezervari" className="rounded-full bg-amber-500 px-7 py-4 text-sm font-bold text-[#12261E] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-400">Rezervă o masă <span aria-hidden="true">↗</span></Link>
              <Link href="/meniu" className="rounded-full border border-white/45 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-amber-300 hover:text-amber-200">Descoperă meniul</Link>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-5 text-xs text-white/75 sm:mt-24">
            <span className="font-semibold uppercase tracking-[0.16em] text-amber-200">Patru case. O poveste.</span>
            <span>Uranus</span><span>Casa Oprea Soare</span><span>Casa Elena Lupescu</span><span>Palatul Mikes · Cluj</span>
          </div>
        </div>
      </section>

      {/* 2. Cele 4 locații */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Arhitectură &amp; atmosferă
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              Patru adrese, aceeași ospitalitate
            </h2>
          </div>
          <Link
            href="/restaurante"
            className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
          >
            Vezi orarul de sărbători →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((location) => <HomeLocationCard key={location.id} location={location} />)}
        </div>
      </section>

      {/* 3. Highlights din meniul Uranus */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Din bucătăria Uranus
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              Câteva gusturi de la han
            </h2>
          </div>
          <Link
            href="/meniu"
            className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none"
          >
            Deschide meniul complet
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredMenu.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${item.tags.includes("Recomandarea Bucătarului") ? "border-amber-500/45 bg-amber-50/55 shadow-sm" : "border-[#12261E]/15 bg-white"}`}
            >
              <div>
                {item.tags.includes("Recomandarea Bucătarului") && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12261E] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-300">Recomandarea bucătarului</span>}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                      {item.category} · {item.weight}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#12261E]">
                      {item.name}
                    </h3>
                  </div>
                  <span className="rounded-lg bg-[#12261E] px-3 py-1 text-sm font-semibold text-amber-300">
                    {item.priceRon} lei
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#12261E]/80">
                  {item.description}
                </p>
              </div>

              {item.beerPairing && (
                <div className="mt-4 rounded-xl border border-amber-500/25 bg-[#FAF7F2] px-4 py-2.5 text-xs text-[#12261E]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800"><Icon name="beer" size={14} /> Bere potrivită: </span>
                  {item.beerPairing}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <GroupMealConfigurator />

      {/* 4. Promoții active & sezoniere */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#12261E]/15 bg-white p-7 shadow-sm sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Oferte curente &amp; sezoniere
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E]">
                Campanii valabile acum
              </h2>
            </div>
            <Link
              href="/promotii"
              className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
            >
              Vezi toate promoțiile &amp; arhiva →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredPromotions.map((promo) => (
              <article
                key={promo.id}
                className="flex flex-col justify-between rounded-2xl border border-[#12261E]/12 bg-[#FAF7F2] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-amber-800">
                      {promo.badge}
                    </span>
                    <span className="rounded-full bg-[#12261E] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-300">
                      {promo.status === "active" ? "Activă" : "Sezonieră"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#12261E]">
                    {promo.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#12261E]/80">
                    {promo.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#12261E]/10 pt-3 text-[11px] text-[#12261E]/70">
                  <span>{promo.cities.join(" · ")}</span>
                  <span className="font-semibold text-amber-900">
                    {promo.highlight ?? "Detalii la han"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Program artistic */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl bg-[#12261E] p-7 text-[#FAF7F2] sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Seri cu muzică live</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">La masă, cu un strop de spectacol</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">Pian, vioară, taraf și dansuri populare completează experiența la casele noastre. Alege seara și rezervă direct.</p>
            <Link href="/restaurante#program-artistic" className="mt-5 inline-flex rounded-full bg-amber-500 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none">Vezi programul artistic</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { place: "Uranus", detail: "Joi–Sâmbătă · seara", music: "Taraful Andrei Racu Band" },
              { place: "Casa Oprea Soare", detail: "Marți, Joi–Sâmbătă", music: "Pian, vioară & dansuri populare" },
              { place: "Casa Elena Lupescu", detail: "Miercuri–Duminică", music: "Muzică live & pian" },
            ].map((show) => (
              <article key={show.place} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300">{show.detail}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold">{show.place}</h3>
                <p className="mt-2 text-sm text-white/75">{show.music}</p>
              </article>
            ))}
          </div>
          <div className="lg:col-span-2"><p className="mt-7 text-xs font-semibold uppercase tracking-[.16em] text-amber-300">Următoarele seri programate · rezervă direct la ora spectacolului</p><UpcomingArtisticShows /></div>
        </div>
      </section>

      {/* 6. Prânz & comandă */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="rounded-3xl border border-[#12261E]/10 bg-white p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Pauza de prânz, rezolvată</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold">Hai la o prânzeală</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75">Meniu de prânz cu preparate tradiționale, gătite zilnic în restaurantele din București. Meniul se actualizează de două ori pe lună.</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-serif text-2xl font-semibold text-amber-800">40,9 lei <span className="font-sans text-xs font-medium text-[#12261E]/60">/ meniu</span></span>
            <Link href="/promotii" className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none">Descoperă ofertele</Link>
          </div>
          <p className="mt-4 border-t border-[#12261E]/10 pt-4 text-xs text-[#12261E]/65">Cu OUT4FOOD, la 5 meniuri de prânz comandate primești unul gratuit în grupul City Grill.</p>
        </article>
        <article className="flex flex-col justify-between rounded-3xl border border-amber-600/20 bg-[#F1E8D9] p-7 sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">Acasă sau la birou</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">Gustul Hanului, la tine</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75">Comandă preparatele preferate prin platformele de livrare partenere sau alege ridicarea comenzii.</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://glovoapp.com/" className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]">Comandă prin Glovo</a>
            <a href="https://food.bolt.eu/" className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]">Comandă prin Bolt Food</a>
          </div>
        </article>
      </section>
    </div>
  );
}
