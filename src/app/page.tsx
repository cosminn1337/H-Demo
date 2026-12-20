"use client";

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
import { useLocale } from "@/lib/useLocale";

export default function HomePage() {
  const { locale } = useLocale();
  const en = locale === "en";
  const breakfastLocationIds = LOCATIONS.filter((location) => MENU_ITEMS.some((item) => item.category === "Mic dejun" && item.locationIds?.includes(location.id))).map((location) => location.id);
  const featuredMenu = MENU_ITEMS
    .filter((item) => item.locationIds?.includes("uranus") && (item.tags.includes("Recomandarea Bucătarului") || item.tags.includes("Pentru 2+ persoane") || item.beerPairing))
    .sort((a, b) => Number(Boolean(b.tags.includes("Recomandarea Bucătarului"))) - Number(Boolean(a.tags.includes("Recomandarea Bucătarului"))))
    .slice(0, 4);
  const featuredPromotions = PROMOTIONS.filter(
    (promo) => promo.status === "active" || promo.status === "seasonal"
  ).slice(0, 3);
  const promoEnglish: Record<string, { title: string; summary: string; badge: string; highlight?: string }> = {
    "craciun-2026": { title: "Christmas Parties 2026", summary: "Festive menus, open bar and team party packages for groups of 30 or more.", badge: "Featured · seasonal", highlight: "Menu + Open Bar · from 299 lei + VAT" },
    "winter-moments-2027": { title: "Winter Moments 2027", summary: "10% off event menus and a reduced deposit of 20% for weddings, christenings and corporate events in January–February 2027 (minimum 30 guests).", badge: "Events", highlight: "10% off · 20% deposit" },
    "revelion-2027": { title: "New Year's Eve 2027 at the Han", summary: "Celebrate with live music, a festive menu and a full drinks package at our Bucharest locations.", badge: "Seasonal", highlight: "Limited availability" },
    "out4food-cashback": { title: "OUT4FOOD — Cashback on every visit", summary: "Three loyalty tiers for Hanu' Berarilor guests: Silver 8%, Gold 10% and Ambassador 12% cashback.", badge: "Loyalty", highlight: "8% / 10% / 12% cashback" },
    pranzeala: { title: "Lunch at the Han", summary: "A lunch menu made for the office break, served quickly at our Bucharest locations.", badge: "Lunch", highlight: "Monday – Friday" },
    "meniul-zilei-cluj": { title: "Daily Menu at Palatul Mikes, Cluj", summary: "A dedicated lunch offer in Piața Muzeului, with freshly prepared soup and main course every day.", badge: "Cluj-Napoca", highlight: "Monday – Friday" },
  };

  return (
    <div className="space-y-24 pb-24">
      {/* 1. Hero */}
      <section className="relative isolate min-h-[min(650px,calc(100svh-72px))] overflow-hidden bg-[#12261E] text-[#FAF7F2] sm:min-h-[min(730px,calc(100svh-72px))]">
        <div className="absolute inset-0 -z-20"><ImageWithFallback src="https://hanuberarilor.ro/wp-content/uploads/2024/01/slider-homebar2.png" alt={en ? "Historic Hanu' Berarilor interior" : "Interiorul istoric Hanu' Berarilor"} priority sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1712]/95 via-[#0B1712]/75 to-[#0B1712]/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B1712]/70 via-transparent to-[#0B1712]/10" />
        <div className="mx-auto flex min-h-[min(650px,calc(100svh-72px))] max-w-7xl flex-col justify-center px-5 py-14 sm:min-h-[min(730px,calc(100svh-72px))] sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-300">
              <span className="h-px w-9 bg-amber-400" /> {en ? "Since 1914 · Bucharest & Cluj-Napoca" : "Din 1914 · București & Cluj-Napoca"}
            </p>
            <h1 className="mt-7 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {en ? <>Where <em className="font-normal text-amber-300">stories</em> are shared around the table.</> : <>Locul unde <em className="font-normal text-amber-300">poveștile</em> se spun la masă.</>}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              {en ? "Historic houses, Romanian cooking and freshly poured beer. Come and experience genuine Romanian hospitality." : "Case cu istorie, bucate românești și bere rece la halbă. Te așteptăm să trăiești gustul ospitalității adevărate."}
            </p>
            <AdaptiveHeroStatus breakfastLocationIds={breakfastLocationIds} />
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/rezervari" className="rounded-full bg-amber-500 px-7 py-4 text-sm font-bold text-[#12261E] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-400">{en ? "Book a table" : "Rezervă o masă"} <span aria-hidden="true">↗</span></Link>
              <Link href="/meniu" className="rounded-full border border-white/45 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-amber-300 hover:text-amber-200">{en ? "Explore the menu" : "Descoperă meniul"}</Link>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-5 text-xs text-white/75 sm:mt-24">
            <span className="font-semibold uppercase tracking-[0.16em] text-amber-200">{en ? "Four houses. One story." : "Patru case. O poveste."}</span>
            <span>Uranus</span><span>Casa Oprea Soare</span><span>Casa Elena Lupescu</span><span>Palatul Mikes · Cluj</span>
          </div>
        </div>
      </section>

      {/* 2. Cele 4 locații */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              {en ? "Architecture & atmosphere" : "Arhitectură & atmosferă"}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              {en ? "Four addresses, one warm welcome" : "Patru adrese, aceeași ospitalitate"}
            </h2>
          </div>
          <Link
            href="/restaurante"
            className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
          >
            {en ? "View holiday hours →" : "Vezi orarul de sărbători →"}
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
              {en ? "From the Uranus kitchen" : "Din bucătăria Uranus"}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E] sm:text-4xl">
              {en ? "A taste of the Han" : "Câteva gusturi de la han"}
            </h2>
          </div>
          <Link
            href="/meniu"
            className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none"
          >
            {en ? "Explore the full menu" : "Deschide meniul complet"}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredMenu.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${item.tags.includes("Recomandarea Bucătarului") ? "border-amber-500/45 bg-amber-50/55 shadow-sm" : "border-[#12261E]/15 bg-white"}`}
            >
              <div>
                {item.tags.includes("Recomandarea Bucătarului") && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12261E] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-300">{en ? "Chef's recommendation" : "Recomandarea bucătarului"}</span>}
                <div className="flex items-start justify-between gap-4">
                  <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                      {en ? (({ "Aperitive": "Starters", "Supe": "Soups", "Salate": "Salads", "Pește": "Fish", "Burgeri": "Burgers", "Feluri principale": "Main courses", "Mic dejun": "Breakfast", "Vită": "Beef", "Pasăre": "Poultry", "Porc": "Pork", "Miel": "Lamb", "Cârnați": "Sausages", "Garnituri": "Sides", "Pâine": "Bread", "Deserturi": "Desserts", "Bere": "Beer", "Cocktailuri": "Cocktails", "Băuturi fără alcool": "Soft drinks", "Vinuri": "Wines", "Spirtoase": "Spirits", "Cafea & ceai": "Coffee & tea" } as Record<string, string>)[item.category] ?? item.category) : item.category} · {item.weight}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#12261E]">
                      {en ? (({ "Metru de mici": "Romanian Mici Sharing Platter", Sarmale: "Romanian Cabbage Rolls", "Brânzeturi și mezeluri": "Cheese & Charcuterie Board", "Antreuri calde de sufragerie": "Warm Sharing Starters" } as Record<string, string>)[item.name] ?? item.name) : item.name}
                    </h3>
                  </div>
                  <span className="rounded-lg bg-[#12261E] px-3 py-1 text-sm font-semibold text-amber-300">
                    {item.priceRon} lei
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#12261E]/80">
                  {en ? ({ "metru-mici": "Grilled Romanian mici served with fries, pickles and horseradish.", sarmale: "Romanian cabbage rolls served with polenta and a little chilli.", "burger-wagyu": "With our house sauce, Cheddar, fries and coleslaw.", "ciolan-porc": "Slow-cooked pork knuckle with braised cabbage, horseradish and polenta.", "metru-carnati": "Four kinds of sausages, pickles and beet salad.", "metru-porc": "Ribs, pork neck, sausages, pork knuckle and sides.", "platou-carne-co": "Chicken breast, pork neck, turkey, mici and sausages.", "platou-gloria": "Sausages, mici, crispy chicken and fries.", "branzeturi-mezeluri": "A generous selection of cheeses, cured meats and olives.", "antreuri-calde": "Cheese bites, meatballs, stuffed mushrooms and pickles." }[item.id] ?? item.description) : item.description}
                </p>
              </div>

              {item.beerPairing && (
                <div className="mt-4 rounded-xl border border-amber-500/25 bg-[#FAF7F2] px-4 py-3 text-xs leading-relaxed text-[#12261E]">
                  <span className="flex items-center gap-1.5 font-semibold text-amber-800"><Icon name="beer" size={14} /> {en ? "Beer pairing" : "Bere potrivită"}</span>
                  <span className="mt-1 block">{en ? ({ "metru-mici": "Ursus Premium lager — balanced and refreshing with grilled mici.", "burger-wagyu": "Peroni Nastro Azzurro — a light lager with a clean finish.", sarmale: "Kozel Dark — subtle malt notes complement the polenta.", "ciolan-porc": "Ursus Black — dark beer with roasted malt notes." }[item.id] ?? item.beerPairing) : item.beerPairing}</span>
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
                {en ? "Current & seasonal offers" : "Oferte curente & sezoniere"}
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#12261E]">
                {en ? "Offers available now" : "Campanii valabile acum"}
              </h2>
            </div>
            <Link
              href="/promotii"
              className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline"
            >
              {en ? "View all offers & archive →" : "Vezi toate promoțiile & arhiva →"}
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
                      {en ? promoEnglish[promo.id]?.badge ?? promo.badge : promo.badge}
                    </span>
                    <span className="rounded-full bg-[#12261E] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-300">
                      {promo.status === "active" ? (en ? "Active" : "Activă") : (en ? "Seasonal" : "Sezonieră")}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#12261E]">
                    {en ? promoEnglish[promo.id]?.title ?? promo.title : promo.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#12261E]/80">
                    {en ? promoEnglish[promo.id]?.summary ?? promo.summary : promo.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#12261E]/10 pt-3 text-[11px] text-[#12261E]/70">
                  <span>{promo.cities.map((city) => en && city === "București" ? "Bucharest" : city).join(" · ")}</span>
                  <span className="font-semibold text-amber-900">
                    {en ? promoEnglish[promo.id]?.highlight ?? "Ask at the Han" : promo.highlight ?? "Detalii la han"}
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">{en ? "Live music evenings" : "Seri cu muzică live"}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">{en ? "A little live entertainment with dinner" : "La masă, cu un strop de spectacol"}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{en ? "Piano, violin, traditional bands and folk dancing bring each house to life. Choose an evening and book directly." : "Pian, vioară, taraf și dansuri populare completează experiența la casele noastre. Alege seara și rezervă direct."}</p>
            <Link href="/restaurante#program-artistic" className="mt-5 inline-flex rounded-full bg-amber-500 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none">{en ? "View the live music schedule" : "Vezi programul artistic"}</Link>
          </div>
          <div><p className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-amber-300">{en ? "Coming up" : "Următoarele seri programate"}</p><UpcomingArtisticShows /></div>
        </div>
      </section>

      {/* 6. Prânz & comandă */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="rounded-3xl border border-[#12261E]/10 bg-white p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">{en ? "Your lunch break, sorted" : "Pauza de prânz, rezolvată"}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold">{en ? "Come for lunch" : "Hai la o prânzeală"}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75">{en ? "Traditional dishes freshly prepared every day at our Bucharest restaurants. The menu is updated twice a month." : "Meniu de prânz cu preparate tradiționale, gătite zilnic în restaurantele din București. Meniul se actualizează de două ori pe lună."}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-serif text-2xl font-semibold text-amber-800">40,9 lei <span className="font-sans text-xs font-medium text-[#12261E]/60">{en ? "/ meal" : "/ meniu"}</span></span>
            <Link href="/promotii" className="rounded-full bg-[#12261E] px-5 py-3 text-xs font-semibold text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none">{en ? "Explore offers" : "Descoperă ofertele"}</Link>
          </div>
          <p className="mt-4 border-t border-[#12261E]/10 pt-4 text-xs text-[#12261E]/65">{en ? "With OUT4FOOD, order five lunch menus and get one free across the City Grill group." : "Cu OUT4FOOD, la 5 meniuri de prânz comandate primești unul gratuit în grupul City Grill."}</p>
        </article>
        <article className="flex flex-col justify-between rounded-3xl border border-amber-600/20 bg-[#F1E8D9] p-7 sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">{en ? "At home or at the office" : "Acasă sau la birou"}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">{en ? "The taste of the Han, delivered" : "Gustul Hanului, la tine"}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#12261E]/75">{en ? "Order your favourites through our delivery partners or choose pickup." : "Comandă preparatele preferate prin platformele de livrare partenere sau alege ridicarea comenzii."}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://glovoapp.com/" className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]">{en ? "Order with Glovo" : "Comandă prin Glovo"}</a>
            <a href="https://food.bolt.eu/" className="rounded-xl border border-[#12261E]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12261E]">{en ? "Order with Bolt Food" : "Comandă prin Bolt Food"}</a>
          </div>
        </article>
      </section>
    </div>
  );
}
