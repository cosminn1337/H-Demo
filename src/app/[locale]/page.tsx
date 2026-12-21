import Link from "next/link";
import { LOCATIONS } from "@/data/locations";
import { MENU_ITEMS } from "@/data/menu";
import { PROMOTIONS } from "@/data/promotions";
import { PROMOTION_EN } from "@/data/promotions-en";
import { MENU_BEER_PAIRING_EN, MENU_CATEGORY_EN, MENU_DESCRIPTION_EN, MENU_NAME_EN, translateCityToEnglish } from "@/data/home-translations";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { LocalizedText as T } from "@/components/ui/LocalizedText";
import { HomeLocationCard } from "@/components/locations/HomeLocationCard";
import { Icon } from "@/components/ui/Icon";
import { AdaptiveHeroStatus } from "@/components/ui/AdaptiveHeroStatus";
import { GroupMealConfigurator } from "@/components/menu/GroupMealConfigurator";
import { UpcomingArtisticShows } from "@/components/events/UpcomingArtisticShows";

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
      <section className="relative isolate min-h-[min(650px,calc(100svh-72px))] overflow-hidden bg-[#12261E] text-[#FAF7F2] sm:min-h-[min(730px,calc(100svh-72px))]">
        <div className="absolute inset-0 -z-20"><ImageWithFallback src="https://hanuberarilor.ro/wp-content/uploads/2024/01/slider-homebar2.png" alt="Interiorul istoric Hanu' Berarilor" altEn="Historic Hanu' Berarilor interior" priority sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1712]/95 via-[#0B1712]/75 to-[#0B1712]/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B1712]/70 via-transparent to-[#0B1712]/10" />
        <div className="mx-auto flex min-h-[min(650px,calc(100svh-72px))] max-w-7xl flex-col justify-center px-5 py-14 sm:min-h-[min(730px,calc(100svh-72px))] sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-300">
              <span className="h-px w-9 bg-amber-400" /> <T ro="Din 1914 · București & Cluj-Napoca" en="Since 1914 · Bucharest & Cluj-Napoca" />
            </p>
            <h1 className="mt-7 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              <T
                ro={<>Locul unde <em className="font-normal text-amber-300">poveștile</em> se spun la masă.</>}
                en={<>Where <em className="font-normal text-amber-300">stories</em> are shared around the table.</>}
              />
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              <T ro="Case cu istorie, bucate românești și bere rece la halbă. Te așteptăm să trăiești gustul ospitalității adevărate." en="Historic houses, Romanian cooking and freshly poured beer. Come and experience genuine Romanian hospitality." />
            </p>
            <AdaptiveHeroStatus breakfastLocationIds={breakfastLocationIds} />
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/rezervari" className="rounded-full bg-amber-500 px-7 py-4 text-sm font-bold text-[#12261E] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-400"><T ro="Rezervă o masă" en="Book a table" /> <span aria-hidden="true">↗</span></Link>
              <Link href="/meniu" className="rounded-full border border-white/45 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-amber-300 hover:text-amber-200"><T ro="Descoperă meniul" en="Explore the menu" /></Link>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-5 text-xs text-white/75 sm:mt-24">
            <span className="font-semibold uppercase tracking-[0.16em] text-amber-200"><T ro="Patru case. O poveste." en="Four houses. One story." /></span>
            <span>Uranus</span><span>Casa Oprea Soare</span><span>Casa Elena Lupescu</span><span>Palatul Mikes · Cluj</span>
          </div>
        </div>
      </section>

      {/* 2. Cele 4 locații */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              <T ro="Arhitectură & atmosferă" en="Architecture & atmosphere" />
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              <T ro="Patru adrese, aceeași ospitalitate" en="Four addresses, one warm welcome" />
            </h2>
          </div>
          <Link
            href="/restaurante"
            className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
          >
            <T ro="Vezi orarul de sărbători →" en="View holiday hours →" />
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
              <T ro="Din bucătăria Uranus" en="From the Uranus kitchen" />
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              <T ro="Câteva gusturi de la han" en="A taste of the Han" />
            </h2>
          </div>
          <Link
            href="/meniu"
            className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none"
          >
            <T ro="Deschide meniul complet" en="Explore the full menu" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredMenu.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${item.tags.includes("Recomandarea Bucătarului") ? "border-amber-500/45 bg-amber-50/55 shadow-sm" : "border-[#12261E]/15 bg-white"}`}
            >
              <div>
                {item.tags.includes("Recomandarea Bucătarului") && <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#12261E] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-300"><T ro="Recomandarea bucătarului" en="Chef's recommendation" /></span>}
                <div className="flex items-start justify-between gap-4">
                  <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                      <T ro={item.category} en={MENU_CATEGORY_EN[item.category] ?? item.category} /> · {item.weight}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#12261E]">
                      <T ro={item.name} en={MENU_NAME_EN[item.name] ?? item.name} />
                    </h3>
                  </div>
                  <span className="rounded-lg bg-[#12261E] px-3 py-1 text-sm font-semibold text-amber-300">
                    {item.priceRon} lei
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#12261E]/80">
                  <T ro={item.description} en={MENU_DESCRIPTION_EN[item.id] ?? item.description} />
                </p>
              </div>

              {item.beerPairing && (
                <div className="mt-4 rounded-xl border border-amber-500/25 bg-[#FAF7F2] px-4 py-3 text-xs leading-relaxed text-[#12261E]">
                  <span className="flex items-center gap-1.5 font-semibold text-amber-800"><Icon name="beer" size={14} /> <T ro="Bere potrivită" en="Beer pairing" /></span>
                  <span className="mt-1 block"><T ro={item.beerPairing} en={MENU_BEER_PAIRING_EN[item.id] ?? item.beerPairing} /></span>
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
                <T ro="Oferte curente & sezoniere" en="Current & seasonal offers" />
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E]">
                <T ro="Campanii valabile acum" en="Offers available now" />
              </h2>
            </div>
            <Link
              href="/promotii"
              className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
            >
              <T ro="Vezi toate promoțiile & arhiva →" en="View all offers & archive →" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredPromotions.map((promo) => {
              const promoEn = PROMOTION_EN[promo.id];
              return (
                <article
                  key={promo.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#12261E]/12 bg-[#FAF7F2] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-amber-800">
                        <T ro={promo.badge} en={promoEn?.badge ?? promo.badge} />
                      </span>
                      <span className="rounded-full bg-[#12261E] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-300">
                        <T ro={promo.status === "active" ? "Activă" : "Sezonieră"} en={promo.status === "active" ? "Active" : "Seasonal"} />
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#12261E]">
                      <T ro={promo.title} en={promoEn?.title ?? promo.title} />
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#12261E]/80">
                      <T ro={promo.summary} en={promoEn?.summary ?? promo.summary} />
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#12261E]/10 pt-3 text-[11px] text-[#12261E]/70">
                    <span><T ro={promo.cities.join(" · ")} en={promo.cities.map(translateCityToEnglish).join(" · ")} /></span>
                    <span className="font-semibold text-amber-900">
                      <T ro={promo.highlight ?? "Detalii la han"} en={promoEn?.highlight ?? "Ask at the Han"} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Program artistic */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl bg-[#12261E] p-7 text-[#FAF7F2] sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300"><T ro="Seri cu muzică live" en="Live music evenings" /></p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl"><T ro="La masă, cu un strop de spectacol" en="A little live entertainment with dinner" /></h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75"><T ro="Pian, vioară, taraf și dansuri populare completează experiența la casele noastre. Alege seara și rezervă direct." en="Piano, violin, traditional bands and folk dancing bring each house to life. Choose an evening and book directly." /></p>
            <Link href="/restaurante#program-artistic" className="mt-5 inline-flex rounded-full bg-amber-500 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"><T ro="Vezi programul artistic" en="View the live music schedule" /></Link>
          </div>
          <div><p className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-amber-300"><T ro="Următoarele seri programate" en="Coming up" /></p><UpcomingArtisticShows /></div>
        </div>
      </section>

      {/* 6. Prânz & comandă */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="rounded-3xl border border-[#12261E]/10 bg-white p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700"><T ro="Pauza de prânz, rezolvată" en="Your lunch break, sorted" /></p>
          <h2 className="mt-2 font-serif text-3xl font-semibold"><T ro="Hai la o prânzeală" en="Come for lunch" /></h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75"><T ro="Meniu de prânz cu preparate tradiționale, gătite zilnic în restaurantele din București. Meniul se actualizează de două ori pe lună." en="Traditional dishes freshly prepared every day at our Bucharest restaurants. The menu is updated twice a month." /></p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-serif text-2xl font-semibold text-amber-800">40,9 lei <span className="font-sans text-xs font-medium text-[#12261E]/60"><T ro="/ meniu" en="/ meal" /></span></span>
            <Link href="/promotii" className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none"><T ro="Descoperă ofertele" en="Explore offers" /></Link>
          </div>
          <p className="mt-4 border-t border-[#12261E]/10 pt-4 text-xs text-[#12261E]/65"><T ro="Cu OUT4FOOD, la 5 meniuri de prânz comandate primești unul gratuit în grupul City Grill." en="With OUT4FOOD, order five lunch menus and get one free across the City Grill group." /></p>
        </article>
        <article className="flex flex-col justify-between rounded-3xl border border-amber-600/20 bg-[#F1E8D9] p-7 sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800"><T ro="Acasă sau la birou" en="At home or at the office" /></p>
            <h2 className="mt-2 font-serif text-3xl font-semibold"><T ro="Gustul Hanului, la tine" en="The taste of the Han, delivered" /></h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75"><T ro="Comandă preparatele preferate prin platformele de livrare partenere sau alege ridicarea comenzii." en="Order your favourites through our delivery partners or choose pickup." /></p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://glovoapp.com/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]"><T ro="Comandă prin Glovo" en="Order with Glovo" /></a>
            <a href="https://food.bolt.eu/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]"><T ro="Comandă prin Bolt Food" en="Order with Bolt Food" /></a>
          </div>
        </article>
      </section>
    </div>
  );
}
