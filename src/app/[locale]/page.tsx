import { Suspense } from "react";
import Link from "next/link";
import { LOCATIONS } from "@/data/locations";
import { MENU_ITEMS } from "@/data/menu";
import { PROMOTIONS } from "@/data/promotions";
import { PROMOTION_EN } from "@/data/promotions-en";
import {
  MENU_BEER_PAIRING_EN,
  MENU_CATEGORY_EN,
  MENU_DESCRIPTION_EN,
  MENU_NAME_EN,
  translateCityToEnglish,
} from "@/data/home-translations";
import type { Locale } from "@/lib/locale-context";
import { localePath } from "@/lib/locale-path";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { HomeLocationCard } from "@/components/locations/HomeLocationCard";
import { Icon } from "@/components/ui/Icon";
import { AdaptiveHeroStatus } from "@/components/ui/AdaptiveHeroStatus";
import { GroupMealConfigurator } from "@/components/menu/GroupMealConfigurator";
import { UpcomingArtisticShows } from "@/components/events/UpcomingArtisticShows";

async function HomeContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "ro";
  const isEn = locale === "en";

  const breakfastLocationIds = LOCATIONS.filter((location) =>
    MENU_ITEMS.some((item) => item.category === "Mic dejun" && item.locationIds?.includes(location.id))
  ).map((location) => location.id);

  const featuredMenu = MENU_ITEMS
    .filter(
      (item) =>
        item.locationIds?.includes("uranus") &&
        (item.tags.includes("Recomandarea Bucătarului") ||
          item.tags.includes("Pentru 2+ persoane") ||
          item.beerPairing)
    )
    .sort(
      (a, b) =>
        Number(Boolean(b.tags.includes("Recomandarea Bucătarului"))) -
        Number(Boolean(a.tags.includes("Recomandarea Bucătarului")))
    )
    .slice(0, 4);

  const featuredPromotions = PROMOTIONS.filter(
    (promo) => promo.status === "active" || promo.status === "seasonal"
  ).slice(0, 3);

  return (
    <div className="space-y-24 pb-24">
      {/* 1. Hero */}
      <section className="relative isolate min-h-[min(650px,calc(100svh-72px))] overflow-hidden bg-[#12261E] text-[#FAF7F2] sm:min-h-[min(730px,calc(100svh-72px))]">
        <div className="absolute inset-0 -z-20">
          <ImageWithFallback
            src="https://hanuberarilor.ro/wp-content/uploads/2024/01/slider-homebar2.png"
            alt="Interiorul istoric Hanu' Berarilor"
            altEn="Historic Hanu' Berarilor interior"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1712]/95 via-[#0B1712]/75 to-[#0B1712]/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B1712]/70 via-transparent to-[#0B1712]/10" />
        <div className="mx-auto flex min-h-[min(650px,calc(100svh-72px))] max-w-7xl flex-col justify-center px-5 py-14 sm:min-h-[min(730px,calc(100svh-72px))] sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-300">
              <span className="h-px w-9 bg-amber-400" />{" "}
              {isEn ? "Since 1914 · Bucharest & Cluj-Napoca" : "Din 1914 · București & Cluj-Napoca"}
            </p>
            <h1 className="mt-7 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {isEn ? (
                <>
                  Where <em className="font-normal text-amber-300">stories</em> are shared around the table.
                </>
              ) : (
                <>
                  Locul unde <em className="font-normal text-amber-300">poveștile</em> se spun la masă.
                </>
              )}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              {isEn
                ? "Historic houses, Romanian cooking and freshly poured beer. Come and experience genuine Romanian hospitality."
                : "Case cu istorie, bucate românești și bere rece la halbă. Te așteptăm să trăiești gustul ospitalității adevărate."}
            </p>
            <AdaptiveHeroStatus breakfastLocationIds={breakfastLocationIds} />
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={localePath(locale, "/rezervari")}
                className="rounded-full bg-amber-500 px-7 py-4 text-sm font-bold text-[#12261E] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-400"
              >
                {isEn ? "Book a table" : "Rezervă o masă"} <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href={localePath(locale, "/meniu")}
                className="rounded-full border border-white/45 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-amber-300 hover:text-amber-200"
              >
                {isEn ? "Explore the menu" : "Descoperă meniul"}
              </Link>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-5 text-xs text-white/75 sm:mt-24">
            <span className="font-semibold uppercase tracking-[0.16em] text-amber-200">
              {isEn ? "Four houses. One story." : "Patru case. O poveste."}
            </span>
            <span>Uranus</span>
            <span>Casa Oprea Soare</span>
            <span>Casa Elena Lupescu</span>
            <span>Palatul Mikes · Cluj</span>
          </div>
        </div>
      </section>

      {/* 2. Cele 4 locații */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              {isEn ? "Architecture & atmosphere" : "Arhitectură & atmosferă"}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              {isEn ? "Four addresses, one warm welcome" : "Patru adrese, aceeași ospitalitate"}
            </h2>
          </div>
          <Link
            href={localePath(locale, "/restaurante")}
            className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
          >
            {isEn ? "View holiday hours →" : "Vezi orarul de sărbători →"}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((location) => (
            <HomeLocationCard key={location.id} location={location} locale={locale} />
          ))}
        </div>
      </section>

      {/* 3. Highlights din meniul Uranus */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              {isEn ? "From the Uranus kitchen" : "Din bucătăria Uranus"}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              {isEn ? "A taste of the Han" : "Câteva gusturi de la han"}
            </h2>
          </div>
          <Link
            href={localePath(locale, "/meniu")}
            className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none"
          >
            {isEn ? "Explore the full menu" : "Deschide meniul complet"}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredMenu.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${
                item.tags.includes("Recomandarea Bucătarului")
                  ? "border-amber-500/45 bg-amber-50/55 shadow-sm"
                  : "border-[#12261E]/15 bg-white"
              }`}
            >
              <div>
                {item.tags.includes("Recomandarea Bucătarului") && (
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#12261E] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
                    {isEn ? "Chef's recommendation" : "Recomandarea bucătarului"}
                  </span>
                )}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                      {isEn ? (MENU_CATEGORY_EN[item.category] ?? item.category) : item.category} · {item.weight}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#12261E]">
                      {isEn ? (MENU_NAME_EN[item.name] ?? item.name) : item.name}
                    </h3>
                  </div>
                  <span className="rounded-lg bg-[#12261E] px-3 py-1 text-sm font-semibold text-amber-300">
                    {item.priceRon} lei
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#12261E]/80">
                  {isEn ? (MENU_DESCRIPTION_EN[item.id] ?? item.description) : item.description}
                </p>
              </div>

              {item.beerPairing && (
                <div className="mt-4 rounded-xl border border-amber-500/25 bg-[#FAF7F2] px-4 py-3 text-xs leading-relaxed text-[#12261E]">
                  <span className="flex items-center gap-1.5 font-semibold text-amber-800">
                    <Icon name="beer" size={14} /> {isEn ? "Beer pairing" : "Bere potrivită"}
                  </span>
                  <span className="mt-1 block">
                    {isEn ? (MENU_BEER_PAIRING_EN[item.id] ?? item.beerPairing) : item.beerPairing}
                  </span>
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
                {isEn ? "Current & seasonal offers" : "Oferte curente & sezoniere"}
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E]">
                {isEn ? "Offers available now" : "Campanii valabile acum"}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/promotii")}
              className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
            >
              {isEn ? "View all offers & archive →" : "Vezi toate promoțiile & arhiva →"}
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
                        {isEn ? (promoEn?.badge ?? promo.badge) : promo.badge}
                      </span>
                      <span className="rounded-full bg-[#12261E] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-300">
                        {promo.status === "active"
                          ? isEn
                            ? "Active"
                            : "Activă"
                          : isEn
                          ? "Seasonal"
                          : "Sezonieră"}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#12261E]">
                      {isEn ? (promoEn?.title ?? promo.title) : promo.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#12261E]/80">
                      {isEn ? (promoEn?.summary ?? promo.summary) : promo.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#12261E]/10 pt-3 text-[11px] text-[#12261E]/70">
                    <span>
                      {(isEn ? promo.cities.map(translateCityToEnglish) : promo.cities).join(" · ")}
                    </span>
                    <span className="font-semibold text-amber-900">
                      {isEn ? (promoEn?.highlight ?? "Ask at the Han") : (promo.highlight ?? "Detalii la han")}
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              {isEn ? "Live music evenings" : "Seri cu muzică live"}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              {isEn ? "A little live entertainment with dinner" : "La masă, cu un strop de spectacol"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {isEn
                ? "Piano, violin, traditional bands and folk dancing bring each house to life. Choose an evening and book directly."
                : "Pian, vioară, taraf și dansuri populare completează experiența la casele noastre. Alege seara și rezervă direct."}
            </p>
            <Link
              href={localePath(locale, "/restaurante#program-artistic")}
              className="mt-5 inline-flex rounded-full bg-amber-500 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"
            >
              {isEn ? "View the live music schedule" : "Vezi programul artistic"}
            </Link>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-amber-300">
              {isEn ? "Coming up" : "Următoarele seri programate"}
            </p>
            <UpcomingArtisticShows />
          </div>
        </div>
      </section>

      {/* 6. Prânz & comandă */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="rounded-3xl border border-[#12261E]/10 bg-white p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            {isEn ? "Your lunch break, sorted" : "Pauza de prânz, rezolvată"}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold">
            {isEn ? "Come for lunch" : "Hai la o prânzeală"}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75">
            {isEn
              ? "Traditional dishes freshly prepared every day at our Bucharest restaurants. The menu is updated twice a month."
              : "Meniu de prânz cu preparate tradiționale, gătite zilnic în restaurantele din București. Meniul se actualizează de două ori pe lună."}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-serif text-2xl font-semibold text-amber-800">
              {isEn ? "40.9 lei" : "40,9 lei"}{" "}
              <span className="font-sans text-xs font-medium text-[#12261E]/60">
                {isEn ? "/ meal" : "/ meniu"}
              </span>
            </span>
            <Link
              href={localePath(locale, "/promotii")}
              className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none"
            >
              {isEn ? "Explore offers" : "Descoperă ofertele"}
            </Link>
          </div>
          <p className="mt-4 border-t border-[#12261E]/10 pt-4 text-xs text-[#12261E]/65">
            {isEn
              ? "With OUT4FOOD, order five lunch menus and get one free across the City Grill group."
              : "Cu OUT4FOOD, la 5 meniuri de prânz comandate primești unul gratuit în grupul City Grill."}
          </p>
        </article>
        <article className="flex flex-col justify-between rounded-3xl border border-amber-600/20 bg-[#F1E8D9] p-7 sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
              {isEn ? "At home or at the office" : "Acasă sau la birou"}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">
              {isEn ? "The taste of the Han, delivered" : "Gustul Hanului, la tine"}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75">
              {isEn
                ? "Order your favourites through our delivery partners or choose pickup."
                : "Comandă preparatele preferate prin platformele de livrare partenere sau alege ridicarea comenzii."}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://glovoapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]"
            >
              {isEn ? "Order with Glovo" : "Comandă prin Glovo"}
            </a>
            <a
              href="https://food.bolt.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]"
            >
              {isEn ? "Order with Bolt Food" : "Comandă prin Bolt Food"}
            </a>
          </div>
        </article>
      </section>
    </div>
  );
}

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={null}>
      <HomeContent params={params} />
    </Suspense>
  );
}
