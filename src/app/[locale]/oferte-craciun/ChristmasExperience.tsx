"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChristmasInquiryForm } from "@/components/events/ChristmasInquiryForm";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";

type MenuCategory = "Bufet" | "Platouri" | "Finger food";
interface ChristmasMenu { id: string; category: MenuCategory; name: string; price: number; vatPrice: number; description: string; details: string[] }

const MENUS: ChristmasMenu[] = [
  { id: "vis", category: "Bufet", name: "Vis de Crăciun", price: 157, vatPrice: 175, description: "Platouri tradiționale, sărmăluțe, mititei, fripturi și plăcinte de casă — clasicele care nu dau greș niciodată.", details: ["Platou autentic de mezeluri și brânzeturi: șorici, slăninuță cu boia și ceapă, cașcaval afumat și telemea maturată", "Balotină fină și elegantă, infuzată cu ierburi proaspete", "Piftie clară cu bucăți fragede de curcan", "Cremă de fasole cu aromă de trufă", "Zacuscă tradițională", "Felii subțiri de roastbeef cu dulceață de ceapă", "Măsline și legume proaspete", "Sărmăluțe fragede, gătite domol în foi de varză", "Legume de sezon coapte, mămăligă rumenită și cartofi fondanți", "Salată de varză, murături și salată de sfeclă", "Mix de plăcinte făcute în casă"] },
  { id: "iarna", category: "Bufet", name: "Poveste de Iarnă", price: 185, vatPrice: 205, description: "Tobă și jumări făcute în casă, fălcuțe de porc cu demi-glace, pomana porcului și cartofi cu trufe.", details: ["Meniu bufet de sărbătoare", "Tobă și jumări făcute în casă", "Fălcuțe de porc cu sos demi-glace", "Pomană a porcului și cartofi cu trufe", "Desert de sezon"] },
  { id: "traditii", category: "Bufet", name: "Tradiții de Iarnă", price: 240, vatPrice: 265, description: "Cel mai bogat bufet al Hanului: salată boeuf, icre de crap, ciolan, vițel cu demi-glace, coaste BBQ și mix de torturi.", details: ["Bufet festiv cu selecție bogată de preparate", "Salată boeuf și icre de crap", "Ciolan și vițel cu sos demi-glace", "Coaste BBQ și garnituri", "Mix de torturi"] },
  { id: "platou", category: "Platouri", name: "Platouri de Sărbătoare", price: 173, vatPrice: 192, description: "Platouri generoase servite la masă — aperitive bogate, preparate calde și desert, fără bufet.", details: ["Platouri servite la masă", "Selecție de aperitive și preparate calde", "Desert inclus"] },
  { id: "finger-vis", category: "Finger food", name: "Finger Food — Vis de Crăciun", price: 109, vatPrice: 121, description: "Petrecere în picioare, pahar în mână: mini mititei, bulete de cașcaval, crostini și plăcinte de casă.", details: ["Format finger food, ușor de servit în picioare", "Mini mititei și bulete de cașcaval", "Crostini și plăcinte de casă"] },
  { id: "finger-iarna", category: "Finger food", name: "Finger Food — Poveste de Iarnă", price: 132, vatPrice: 146, description: "Varianta bogată: aripioare crispy, cupe cu salată boeuf, cărnăciori de bere și mini prăjituri.", details: ["Aripioare crispy", "Cupe cu salată boeuf", "Cărnăciori de bere", "Mini prăjituri"] },
];

const OPEN_BARS = [
  { name: "Open Bar Clasic", three: 99, six: 142, items: ["Vin & bere", "Cocktailuri fără alcool", "Răcoritoare & cafea"] },
  { name: "Open Bar Select", three: 115, six: 165, items: ["Spirtoase", "Cocktailuri & long drinks", "Vin & bere", "Răcoritoare & cafea"] },
  { name: "Open Bar Premium", three: 130, six: 187, items: ["Spirtoase", "Cocktailuri & long drinks", "Vin, spumant & bere", "Răcoritoare & cafea"] },
];
const CALCULATOR_BARS = [
  { label: "Fără open bar", price: 0 },
  { label: "Clasic — 3 ore (99 lei)", price: 99 },
  { label: "Clasic — 6 ore (142 lei)", price: 142 },
  { label: "Select — 3 ore (115 lei)", price: 115 },
  { label: "Select — 6 ore (165 lei)", price: 165 },
  { label: "Premium — 3 ore (130 lei)", price: 130 },
  { label: "Premium — 6 ore (187 lei)", price: 187 },
];
const BENEFITS = ["Event Manager dedicat", "Mese cocktail incluse", "Meniu personalizat", "Serviciu de hostess", "Parcare în apropiere", "Live cooking stations", "Decor festiv inclus"];

const CHRISTMAS_MENU_EN: Record<string, { category: string; name: string; description: string; details: string[] }> = {
  vis: {
    category: "Buffet",
    name: "A Christmas Dream",
    description: "Traditional platters, cabbage rolls, mici, roasts and homemade pies — timeless favourites for a festive gathering.",
    details: ["Traditional charcuterie and cheese board: pork rind, paprika pork fat with onion, smoked cheese and aged telemea", "Delicate turkey ballotin infused with fresh herbs", "Clear aspic with tender turkey", "Bean cream with truffle aroma", "Traditional vegetable spread", "Thinly sliced roast beef with onion jam", "Olives and fresh vegetables", "Tender cabbage rolls, slowly cooked in cabbage leaves", "Roasted seasonal vegetables, grilled polenta and fondant potatoes", "Cabbage salad, pickles and beetroot salad", "Assorted homemade pies"],
  },
  iarna: {
    category: "Buffet",
    name: "A Winter's Tale",
    description: "Homemade pork head cheese and crackling, pork cheeks with demi-glace, traditional pork feast and truffle potatoes.",
    details: ["Festive buffet menu", "Homemade pork head cheese and crackling", "Pork cheeks with demi-glace sauce", "Traditional pork feast and truffle potatoes", "Seasonal dessert"],
  },
  traditii: {
    category: "Buffet",
    name: "Winter Traditions",
    description: "The Han's most generous buffet: beef salad, carp roe, pork knuckle, veal with demi-glace, BBQ ribs and assorted cakes.",
    details: ["Festive buffet with a generous selection of dishes", "Beef salad and carp roe", "Pork knuckle and veal with demi-glace sauce", "BBQ ribs and side dishes", "Assorted cakes"],
  },
  platou: {
    category: "Platters",
    name: "Festive Platters",
    description: "Generous platters served at the table — abundant starters, hot dishes and dessert, without a buffet.",
    details: ["Platters served at the table", "A selection of starters and hot dishes", "Dessert included"],
  },
  "finger-vis": {
    category: "Finger food",
    name: "Finger Food — A Christmas Dream",
    description: "A standing party with a drink in hand: mini mici, cheese bites, crostini and homemade pies.",
    details: ["Easy-to-serve finger food for a standing reception", "Mini mici and cheese bites", "Crostini and homemade pies"],
  },
  "finger-iarna": {
    category: "Finger food",
    name: "Finger Food — A Winter's Tale",
    description: "A generous selection of crispy wings, beef salad cups, beer sausages and mini cakes.",
    details: ["Crispy chicken wings", "Beef salad cups", "Beer sausages", "Mini cakes"],
  },
};

const BENEFITS_EN = [
  ["Dedicated event manager", "One point of contact, from the first proposal until the last guest leaves."],
  ["Welcome cocktail tables", "Ready to welcome your guests at the start of the event."],
  ["Tailored menu", "Adapted to your preferences, dietary needs and budget."],
  ["Hostess service", "Your guests are welcomed with a smile."],
  ["Nearby parking", "Convenient access and parking options around the venue."],
  ["Live cooking stations", "Our chefs cook and carve in front of your guests."],
  ["Festive decorations", "Decor that complements the building's architecture."],
];

const OPEN_BAR_ITEMS_EN: Record<string, string> = {
  "Vin & bere": "Wine and beer",
  "Cocktailuri fără alcool": "Non-alcoholic cocktails",
  "Răcoritoare & cafea": "Soft drinks and coffee",
  Spirtoase: "Spirits",
  "Cocktailuri & long drinks": "Cocktails and long drinks",
  "Vin, spumant & bere": "Wine, sparkling wine and beer",
};
const OPEN_BAR_NAMES_EN: Record<string, string> = {
  "Open Bar Clasic": "Classic Open Bar",
  "Open Bar Select": "Select Open Bar",
  "Open Bar Premium": "Premium Open Bar",
};

const EXTRAS_EN: Record<string, string> = {
  "Welcome Corner — Bun venit la Han": "Welcome Corner — Welcome to the Han",
  "Stație caldă — Piept de rață": "Carving station — Duck breast",
  "Curcan întreg la cuptor": "Whole roasted turkey",
  "Stație caldă — Cotlete de berbecuț": "Carving station — Lamb chops",
  "Stație de Crêpes Suzette": "Crêpes Suzette station",
};

const EXTRA_DESCRIPTIONS_EN: Record<string, string> = {
  "Țuică sau vin fiert la sosire, jumări crocante, șorici și telemea proaspătă": "Țuică or mulled wine on arrival, crispy pork crackling, pork rind and fresh telemea cheese.",
  "Gătit lent până la crustă aurie, feliat în fața invitaților": "Slow-cooked until golden and carved in front of your guests.",
  "Rumenit cu unt aromat și tranșat la servire": "Roasted with aromatic butter and carved at the table.",
  "Preparate cu ierburi proaspete și sculptate în fața invitaților": "Prepared with fresh herbs and carved in front of your guests.",
  "Clătite flambate cu măiestrie, servite cu înghețată și piersici": "Expertly flambéed crêpes served with ice cream and peaches.",
};

const ENTERTAINMENT_EN: Record<string, [string, string, string]> = {
  "Muzică ambientală": ["Ambient music", "A festive playlist tailored to the moments of the evening", "Included"],
  "Decorațiuni de Crăciun": ["Christmas decorations", "Festive halls in harmony with the building's architecture", "Included"],
  "Program artistic — 2 ore": ["Live entertainment — 2 hours", "A performance created for your celebration", "Included for 100+ guests"],
  DJ: ["DJ", "Dance the night away with music tailored to your team", "On request"],
  "Dansuri de societate": ["Social dancing", "A live performance to open the dance floor", "On request"],
  "Taraf live": ["Live taraf band", "Authentic Romanian folk music for a traditional celebration", "On request"],
};

const RECOMMENDED_PACKAGES = [
  { tier: "Silver", menuId: "vis", menuName: "Vis de Crăciun", menuNameEn: "A Christmas Dream", bar: "Open Bar Clasic", barEn: "Classic Open Bar", price: 299, gross: 343 },
  { tier: "Gold", menuId: "iarna", menuName: "Poveste de Iarnă", menuNameEn: "A Winter's Tale", bar: "Open Bar Select", barEn: "Select Open Bar", price: 350, gross: 401 },
  { tier: "Platinum", menuId: "traditii", menuName: "Tradiții de Iarnă", menuNameEn: "Winter Traditions", bar: "Open Bar Premium", barEn: "Premium Open Bar", price: 427, gross: 487 },
];

const CALCULATOR_BARS_EN = [
  "No open bar",
  "Classic — 3 hours (99 lei)",
  "Classic — 6 hours (142 lei)",
  "Select — 3 hours (115 lei)",
  "Select — 6 hours (165 lei)",
  "Premium — 3 hours (130 lei)",
  "Premium — 6 hours (187 lei)",
];

const LOCATION_COPY_EN: Record<string, string> = {
  "Casa Oprea Soare": "Historic architecture and garden",
  "Casa Elena Lupescu": "An elegant villa, ideal for celebrations",
  "Hanu' Berarilor Uranus": "A gastronomic brewery with a festive atmosphere",
};

export default function ChristmasExperience() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [category, setCategory] = useState<MenuCategory>("Bufet");
  const [selectedMenu, setSelectedMenu] = useState<ChristmasMenu | null>(null);
  const [barHours, setBarHours] = useState<3 | 6>(6);
  const [calcMenu, setCalcMenu] = useState("iarna");
  const [calcBar, setCalcBar] = useState(4);
  const [calcLocation, setCalcLocation] = useState("Casa Oprea Soare");
  const [guestCount, setGuestCount] = useState(50);
  const [extraCost, setExtraCost] = useState(0);
  const selectedCalcMenu = MENUS.find((menu) => menu.id === calcMenu) ?? MENUS[1];
  const selectedCalcBar = CALCULATOR_BARS[calcBar] ?? CALCULATOR_BARS[0];
  const calcBase = selectedCalcMenu.price * 1.11 + selectedCalcBar.price * 1.21 + extraCost;
  const visibleMenus = MENUS.filter((menu) => menu.category === category);
  const selectedMenuDisplay = selectedMenu
    ? isEn ? CHRISTMAS_MENU_EN[selectedMenu.id] : selectedMenu
    : null;
  const navItems = isEn
    ? [["Benefits", "beneficii"], ["Packages", "recomandari"], ["Menus", "meniuri"], ["Open Bar", "openbar"], ["Calculator", "calculator"], ["Extras", "extra"], ["Entertainment", "entertainment"], ["Venues", "restaurante"], ["Enquire", "solicitare"]]
    : [["Beneficii", "beneficii"], ["Pachete", "recomandari"], ["Meniuri", "meniuri"], ["Open Bar", "openbar"], ["Calculator", "calculator"], ["Extra", "extra"], ["Entertainment", "entertainment"], ["Restaurante", "restaurante"], ["Rezervă", "solicitare"]];

  useEffect(() => {
    if (!selectedMenu) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelectedMenu(null); };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", closeOnEscape); document.body.style.overflow = ""; };
  }, [selectedMenu]);

  return <main className="min-h-screen bg-[#08281D] text-[#F8E7B5]">
    <nav aria-label={isEn ? "Christmas offer navigation" : "Navigare ofertă Crăciun"} className="sticky top-0 z-40 border-b border-amber-200/15 bg-[#08281D]/95 px-3 backdrop-blur"><div className="mx-auto flex max-w-6xl gap-5 overflow-x-auto py-3 text-[10px] font-semibold uppercase tracking-[.13em] text-amber-100/75 sm:justify-center sm:gap-7 sm:text-[11px]">{navItems.map(([label, href]) => <a key={href} href={`#${href}`} className="shrink-0 hover:text-amber-300">{label}</a>)}</div></nav>
    <section className="relative isolate flex min-h-[min(760px,88svh)] flex-col items-center justify-center overflow-hidden px-5 py-20 text-center" aria-labelledby="christmas-title">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(31,94,63,.74),transparent_65%),linear-gradient(180deg,#0C3828,#08281D)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-45 [background-image:radial-gradient(#f2d99a_1px,transparent_1.5px),radial-gradient(#fff_1px,transparent_1.5px)] [background-position:0_0,31px_49px] [background-size:137px_131px,173px_167px]" />
      <p className="text-xs font-semibold uppercase tracking-[.34em] text-amber-300">{isEn ? "Christmas Parties 2026" : "Petreceri de Crăciun 2026"}</p>
      <div aria-hidden="true" className="my-7 flex items-center gap-8 text-4xl text-amber-300/75"><span>✳</span><span className="text-6xl">♜</span><span>✳</span></div>
      <p className="text-sm uppercase tracking-[.2em] text-amber-200 sm:tracking-[.42em]">Hanu&apos; Berarilor</p>
      <h1 id="christmas-title" className="mt-4 max-w-5xl font-serif text-5xl leading-[.98] sm:text-7xl lg:text-8xl">{isEn ? "Christmas 2026" : "Crăciun 2026"}</h1>
      <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-lg">{isEn ? "Celebrate with your team in Bucharest's historic houses. Festive menus, open bar, music and Christmas atmosphere — prepared with the warmth of the Han." : "Sărbătorește alături de echipă în casele cu poveste ale Bucureștiului. Meniuri de sărbătoare, open bar, muzică și atmosferă de Crăciun — pregătite cu drag, ca la Han."}</p>
      <a href="#recomandari" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#D9B764] px-7 text-xs font-bold uppercase tracking-[.15em] text-[#12261E] transition hover:bg-[#F0D88D] motion-reduce:transition-none">{isEn ? "Explore the packages" : "Descoperă pachetele"}</a>
      <div aria-hidden="true" className="absolute left-[12%] top-0 hidden h-48 w-px bg-amber-300/70 md:block" /><div aria-hidden="true" className="absolute right-[14%] top-0 hidden h-64 w-px bg-amber-300/70 md:block" />
    </section>

    <section id="beneficii" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="benefits-heading"><h2 id="benefits-heading" className="text-center font-serif text-4xl sm:text-5xl">{isEn ? "Why Hanu’ Berarilor?" : "De ce Hanu' Berarilor?"}</h2><p className="mt-3 text-center text-amber-300/65">✳　✳　✳</p><div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{BENEFITS.map((benefit, index) => <article key={benefit} className="rounded-2xl border border-amber-200/20 bg-white/[.035] p-5 text-center"><span aria-hidden="true" className="text-2xl text-amber-300">{["♙", "◒", "▤", "♧", "♧", "♨", "◎"][index]}</span><h3 className="mt-3 font-serif text-lg font-semibold">{isEn ? BENEFITS_EN[index][0] : benefit}</h3><p className="mt-2 text-xs leading-relaxed text-white/70">{isEn ? BENEFITS_EN[index][1] : ["Un singur om de contact, de la ofertă până la ultimul invitat plecat", "Puse la dispoziție pentru momentul de welcome", "Adaptăm meniul după preferințe, diete și buget", "Invitații sunt întâmpinați cu zâmbetul pe buze", "Acces facil și locuri de parcare în zona locației", "Bucătarii gătesc și tranșează în fața invitaților", "Decor în armonie cu arhitectura clădirii"][index]}</p></article>)}</div></section>

    <section id="recomandari" className="scroll-mt-20 border-y border-amber-200/10 bg-[#0A3022]/65 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="menus-heading"><div className="mx-auto max-w-6xl"><h2 id="menus-heading" className="text-center font-serif text-4xl sm:text-5xl">{isEn ? "Our recommendations" : "Recomandările noastre"}</h2><p className="mt-4 text-center text-sm italic text-white/75">{isEn ? "Menu + 6-hour Open Bar at one price per guest — select a package to view its full menu" : "Meniu + Open Bar 6 ore, într-un singur preț pe persoană — apasă pe pachet pentru tot meniul"}</p><div className="mt-10 overflow-hidden rounded-2xl border border-amber-200/25"><div className="hidden grid-cols-4 bg-white/5 px-5 py-4 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-amber-300 sm:grid"><span>{isEn ? "Package" : "Pachet"}</span><span>{isEn ? "Buffet menu" : "Meniu bufet"}</span><span>{isEn ? "Open Bar (6 hours)" : "Open Bar (6 ore)"}</span><span>{isEn ? "Final price / guest" : "Preț final / persoană"}</span></div>{RECOMMENDED_PACKAGES.map((packageItem, index) => <div key={packageItem.tier} className="grid gap-2 border-t border-amber-100/15 px-5 py-5 text-center sm:grid-cols-4 sm:items-center sm:py-7"><span className="font-serif text-xl text-amber-200">{index === 2 ? "◇ " : "✧ "}{packageItem.tier}</span><button type="button" onClick={() => setSelectedMenu(MENUS.find((menu) => menu.id === packageItem.menuId) ?? null)} className="font-serif text-lg font-semibold hover:text-amber-300">{isEn ? packageItem.menuNameEn : packageItem.menuName}</button><span className="text-sm text-white/80">{isEn ? packageItem.barEn : packageItem.bar}</span><div><strong className="font-serif text-2xl">{packageItem.price} lei <span className="text-xs font-normal">+{isEn ? "VAT" : "TVA"}</span></strong><p className="mt-1 text-xs text-white/55">{packageItem.gross} lei {isEn ? "including VAT" : "cu TVA inclus"}</p></div></div>)}</div><p className="mt-5 text-center text-xs italic text-white/65">{isEn ? "Any menu can be paired with any Open Bar option — the packages above are our recommended combinations." : "Orice meniu se poate combina liber cu orice variantă de open bar — pachetele de mai sus sunt combinațiile recomandate."}</p></div></section>

    <section id="meniuri" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="choose-menu"><h2 id="choose-menu" className="text-center font-serif text-4xl sm:text-5xl">{isEn ? "Choose your festive menu" : "Alege povestea mesei tale"}</h2><p className="mt-3 text-center text-sm italic text-white/70">{isEn ? "Select a menu to see all dishes and details" : "Apasă pe un meniu pentru toate preparatele și detaliile"}</p><div className="mt-8 flex justify-center gap-2" role="tablist" aria-label={isEn ? "Menu category" : "Categoria meniului"}><div className="flex flex-wrap justify-center gap-2">{(["Bufet", "Platouri", "Finger food"] as const).map((item) => <button key={item} type="button" role="tab" aria-selected={category === item} onClick={() => setCategory(item)} className={`min-h-11 rounded-full border px-5 text-xs font-semibold uppercase tracking-[.14em] transition motion-reduce:transition-none ${category === item ? "border-[#D9B764] bg-[#D9B764] text-[#12261E]" : "border-amber-300/60 text-amber-100 hover:bg-white/5"}`}>{isEn ? item === "Bufet" ? "Buffet" : item === "Platouri" ? "Platters" : "Finger food" : item}</button>)}</div></div><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visibleMenus.map((menu) => { const display = isEn ? CHRISTMAS_MENU_EN[menu.id] : menu; return <article key={menu.id} className="flex flex-col items-center rounded-2xl border border-amber-200/25 bg-white/[.035] px-6 py-7 text-center shadow-[0_12px_42px_rgba(0,0,0,.12)]"><span aria-hidden="true" className="-mt-10 mb-3 text-xl text-amber-300">✳</span><h3 className="font-serif text-2xl font-semibold">{display.name}</h3><p className="mt-4 font-serif text-3xl font-semibold">{menu.price} <span className="text-sm font-normal">lei + {isEn ? "VAT / guest" : "TVA / pers."}</span></p><p className="mt-1 text-xs text-white/55">{menu.vatPrice} lei {isEn ? "including 11% VAT" : "cu TVA 11% inclus"}</p><p className="mt-5 flex-1 text-sm leading-relaxed text-white/80">{display.description}</p><button type="button" onClick={() => setSelectedMenu(menu)} className="mt-6 min-h-11 rounded-full bg-[#B92743] px-6 text-xs font-bold uppercase tracking-[.12em] text-white transition hover:bg-[#D43852] motion-reduce:transition-none">{isEn ? "View full menu" : "Vezi tot meniul"}</button></article>; })}</div><p className="mt-5 text-center text-xs text-white/55">{isEn ? "The offer is available for groups of at least 30 guests. Prices and services are confirmed in the final proposal." : "Oferta este valabilă pentru minimum 30 de persoane. Prețurile și serviciile se confirmă în oferta finală."}</p></section>

    <section id="openbar" className="bg-[#0A3022]/65 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="openbar-heading"><div className="mx-auto max-w-6xl"><h2 id="openbar-heading" className="text-center font-serif text-4xl sm:text-5xl">Open Bar</h2><p className="mt-3 text-center text-amber-300/65">✳　✳　✳</p><div className="mx-auto mt-8 flex w-fit overflow-hidden rounded-full border border-amber-300/60"><button type="button" aria-pressed={barHours === 3} onClick={() => setBarHours(3)} className={`min-h-11 px-6 text-sm ${barHours === 3 ? "bg-[#D9B764] text-[#12261E]" : "text-amber-100"}`}>3 {isEn ? "hours" : "ore"}</button><button type="button" aria-pressed={barHours === 6} onClick={() => setBarHours(6)} className={`min-h-11 px-6 text-sm ${barHours === 6 ? "bg-[#D9B764] text-[#12261E]" : "text-amber-100"}`}>6 {isEn ? "hours" : "ore"}</button></div><div className="mt-8 grid gap-5 md:grid-cols-3">{OPEN_BARS.map((bar) => <article key={bar.name} className="flex flex-col rounded-2xl border border-amber-200/25 bg-white/[.035] p-6"><h3 className="text-center font-serif text-2xl font-semibold">{isEn ? OPEN_BAR_NAMES_EN[bar.name] : bar.name}</h3><p className="mt-4 text-center font-serif text-4xl font-semibold">{barHours === 3 ? bar.three : bar.six} <span className="text-sm font-normal">lei + {isEn ? "VAT / guest" : "TVA / pers."}</span></p><ul className="mt-6 flex-1 space-y-3 text-sm text-white/80">{bar.items.map((item) => <li key={item}><span className="mr-3 text-amber-300">✦</span>{isEn ? OPEN_BAR_ITEMS_EN[item] ?? item : item}</li>)}</ul><a href="#solicitare" className="mt-6 rounded-full bg-[#B92743] px-5 py-3 text-center text-xs font-bold uppercase tracking-wider">{isEn ? "View full package" : "Vezi pachetul complet"}</a></article>)}</div></div></section>

    <section id="calculator" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="calculator-heading"><h2 id="calculator-heading" className="text-center font-serif text-4xl sm:text-5xl">{isEn ? "Budget calculator" : "Calculator de buget"}</h2><p className="mt-3 text-center text-sm italic text-white/70">{isEn ? "Quickly estimate your party cost — choose a menu, open bar and guest count" : "Estimează rapid costul petrecerii — alege meniul, open barul și numărul de invitați"}</p><div className="mt-8 rounded-3xl border border-amber-200/20 bg-white/[.035] p-5 sm:p-8"><div className="grid gap-4 md:grid-cols-3"><label className="text-xs font-semibold uppercase tracking-widest text-amber-300">{isEn ? "Menu" : "Meniu"}<select value={calcMenu} onChange={(event) => setCalcMenu(event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-amber-200/25 bg-[#071B13] px-3 text-sm normal-case tracking-normal text-white">{MENUS.map((menu) => <option key={menu.id} value={menu.id}>{isEn ? CHRISTMAS_MENU_EN[menu.id].name : menu.name} — {menu.price} lei</option>)}</select></label><label className="text-xs font-semibold uppercase tracking-widest text-amber-300">Open Bar<select value={calcBar} onChange={(event) => setCalcBar(Number(event.target.value))} className="mt-2 min-h-11 w-full rounded-xl border border-amber-200/25 bg-[#071B13] px-3 text-sm normal-case tracking-normal text-white">{CALCULATOR_BARS.map((bar, index) => <option key={bar.label} value={index}>{isEn ? CALCULATOR_BARS_EN[index] : bar.label}</option>)}</select></label><label className="text-xs font-semibold uppercase tracking-widest text-amber-300">{isEn ? "Number of guests" : "Număr de invitați"}<input type="number" min="30" max="500" value={guestCount} onChange={(event) => setGuestCount(Math.min(500, Math.max(30, Number(event.target.value) || 30)))} className="mt-2 min-h-11 w-full rounded-xl border border-amber-200/25 bg-[#071B13] px-3 text-sm normal-case tracking-normal text-white" /></label><label className="text-xs font-semibold uppercase tracking-widest text-amber-300">{isEn ? "Location" : "Locația"}<select value={calcLocation} onChange={(event) => setCalcLocation(event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-amber-200/25 bg-[#071B13] px-3 text-sm normal-case tracking-normal text-white"><option>Casa Oprea Soare</option><option>Casa Elena Lupescu</option><option>Hanu&apos; Berarilor Uranus</option></select></label></div><div className="mt-6 grid gap-3 border-y border-amber-100/15 py-5 sm:grid-cols-2 lg:grid-cols-3">{[["Welcome Corner — Bun venit la Han", 28], ["Stație caldă — Piept de rață", 41], ["Curcan întreg la cuptor", 41], ["Stație caldă — Cotlete de berbecuț", 43], ["Stație de Crêpes Suzette", 38]].map(([label, price]) => <label key={label} className="flex items-start gap-2 text-xs text-white/80"><input type="checkbox" onChange={(event) => setExtraCost((current) => current + (event.target.checked ? Number(price) : -Number(price)))} className="mt-0.5 accent-amber-400" /><span>{isEn ? EXTRAS_EN[String(label)] ?? String(label) : label} (+{price} lei/{isEn ? "guest" : "pers."})</span></label>)}</div><div className="mt-5 grid gap-4 text-center sm:grid-cols-3 sm:text-left"><div><p className="font-serif text-3xl">{Math.round(calcBase)} lei</p><p className="text-xs text-white/60">{isEn ? "per guest, incl. VAT" : "lei cu TVA / persoană"}</p></div><div><p className="font-serif text-3xl">{Math.round(calcBase * guestCount).toLocaleString(isEn ? "en-GB" : "ro-RO")} lei</p><p className="text-xs text-white/60">{isEn ? "group total, incl. VAT" : "lei cu TVA / total grup"}</p><p className="mt-2 text-xs text-amber-200/75">{isEn ? "Location:" : "Locație:"} {calcLocation}</p></div><div className="flex items-center"><button type="button" onClick={() => window.print()} className="min-h-12 w-full rounded-full bg-[#D9B764] px-5 text-xs font-bold uppercase tracking-wider text-[#12261E]">{isEn ? "▣　View / Download PDF estimate" : "▣　Vizualizează / Descarcă oferta PDF"}</button></div></div><p className="mt-4 text-[11px] leading-relaxed text-white/55">{isEn ? "Indicative estimate: menus include 11% VAT and drinks 21% VAT. The final price and services are confirmed with your event manager." : "Estimare orientativă: meniurile includ TVA 11%, băuturile TVA 21%. Prețul final și serviciile se confirmă împreună cu event managerul."}</p></div></section>

    <section id="extra" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8" aria-labelledby="extra-heading"><h2 id="extra-heading" className="text-center font-serif text-4xl sm:text-5xl">{isEn ? "Extra experiences" : "Extra Experiences"}</h2><p className="mt-3 text-center text-sm italic text-white/70">{isEn ? "A culinary show, cooked and carved in front of your guests" : "Spectacol culinar, gătit și tranșat chiar în fața invitaților"}</p><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Welcome Corner — Bun venit la Han", "Țuică sau vin fiert la sosire, jumări crocante, șorici și telemea proaspătă", 28], ["Stație caldă — Piept de rață", "Gătit lent până la crustă aurie, feliat în fața invitaților", 41], ["Curcan întreg la cuptor", "Rumenit cu unt aromat și tranșat la servire", 41], ["Stație caldă — Cotlete de berbecuț", "Preparate cu ierburi proaspete și sculptate în fața invitaților", 43], ["Stație de Crêpes Suzette", "Clătite flambate cu măiestrie, servite cu înghețată și piersici", 38]].map(([title, copy, price]) => <article key={title} className="rounded-2xl border border-amber-200/20 bg-white/[.035] p-5 text-center"><span className="text-2xl text-amber-300">♨</span><h3 className="mt-3 font-serif text-lg font-semibold">{isEn ? EXTRAS_EN[String(title)] ?? String(title) : title}</h3><p className="mt-3 text-xs leading-relaxed text-white/75">{isEn ? EXTRA_DESCRIPTIONS_EN[String(copy)] ?? String(copy) : copy}</p><p className="mt-4 text-sm text-amber-300">{price} lei + {isEn ? "VAT / guest" : "TVA / pers."}</p></article>)}</div></section>

    <section id="entertainment" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-8" aria-labelledby="entertainment-heading"><h2 id="entertainment-heading" className="text-center font-serif text-4xl sm:text-5xl">Entertainment</h2><div className="mt-10 space-y-3">{[["Muzică ambientală", "Playlist de sărbătoare, adaptat momentelor serii", "Inclus"], ["Decorațiuni de Crăciun", "Saloane decorate festiv, în armonie cu arhitectura clădirii", "Inclus"], ["Program artistic — 2 ore", "Moment artistic dedicat petrecerii tale", "Inclus de la 100 pers."], ["DJ", "Petrecere până târziu, repertoriu adaptat echipei tale", "La cerere"], ["Dansuri de societate", "Moment artistic care deschide ringul de dans", "La cerere"], ["Taraf live", "Lăutărie autentică — petrecere românească", "La cerere"]].map(([title, copy, status]) => { const translated = ENTERTAINMENT_EN[title]; return <article key={title} className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-amber-200/20 px-5 py-4 sm:px-7"><div><h3 className="font-serif text-lg font-semibold">{isEn ? translated?.[0] ?? title : title}</h3><p className="text-xs text-white/65">{isEn ? translated?.[1] ?? copy : copy}</p></div><span className="rounded-full border border-amber-300/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-amber-200">{isEn ? translated?.[2] ?? status : status}</span></article>; })}</div></section>

    <section id="restaurante" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8" aria-labelledby="christmas-locations"><h2 id="christmas-locations" className="text-center font-serif text-4xl sm:text-5xl">{isEn ? "Our venues" : "Locațiile Noastre"}</h2><p className="mt-3 text-center text-sm italic text-white/70">{isEn ? "Choose the right house for your celebration" : "Alege casa potrivită pentru petrecerea ta"}</p><div className="mt-9 grid gap-5 md:grid-cols-3">{[["Casa Oprea Soare", "Str. Poenaru Bordea, nr. 2, București", "Arhitectură istorică și grădină"], ["Casa Elena Lupescu", "Bd. Pache Protopopescu, nr. 51, București", "Vilă elegantă, potrivită pentru petreceri"], ["Hanu' Berarilor Uranus", "Calea Rahovei, nr. 157A, București", "Berărie gastronomică și atmosferă de sărbătoare"]].map(([name, address, copy]) => <article key={name} className="overflow-hidden rounded-2xl border border-amber-200/25 bg-white/[.035]"><div aria-hidden="true" className="grid h-36 place-items-center bg-[radial-gradient(ellipse_at_50%_70%,rgba(217,183,100,.22),transparent_65%)] text-5xl text-amber-300/70">♜　✳　♜</div><div className="p-5 text-center"><h3 className="font-serif text-xl font-semibold">{name}</h3><p className="mt-2 text-xs text-white/60">{isEn ? address.replace("București", "Bucharest").replace("Str.", "St.").replace("Bd.", "Blvd.").replace("nr.", "no.") : address}</p><p className="mt-3 text-sm text-white/75">{isEn ? LOCATION_COPY_EN[name] ?? copy : copy}</p><a href="#solicitare" className="mt-4 inline-flex min-h-10 items-center rounded-full border border-amber-300/50 px-5 text-[10px] font-bold uppercase tracking-wider text-amber-200">{isEn ? "Enquire" : "Vezi galeria +"}</a></div></article>)}</div></section>

    <section id="solicitare" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"><p className="text-center text-xs font-semibold uppercase tracking-[.25em] text-amber-300">{isEn ? "Christmas Parties 2026" : "Petreceri de Crăciun 2026"}</p><h2 className="mt-5 text-center font-serif text-4xl sm:text-5xl">{isEn ? "Request a tailored proposal" : "Cere ofertă personalizată"}</h2><p className="mt-4 mb-8 text-center text-sm italic text-white/70">{isEn ? "Complete the form and we’ll contact you about availability and details." : "Completează formularul și te contactăm pentru disponibilitate și detalii."}</p><ChristmasInquiryForm /><p className="mt-5 text-center text-xs text-white/55">{isEn ? "Available for groups of at least 30 guests · prices are valid for 30 days from the proposal date." : "Oferta este valabilă pentru minimum 30 de persoane · prețurile sunt valabile 30 de zile de la emiterea ofertei."}</p><div className="mt-8 text-center"><Link href={localePath(locale, "/promotii")} className="text-sm font-semibold text-amber-200 underline decoration-amber-300/60 underline-offset-4">{isEn ? "View all promotions" : "Vezi toate promoțiile"}</Link></div></section>

    {selectedMenu && selectedMenuDisplay && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedMenu(null); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="menu-dialog-title" className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-amber-200/30 bg-[linear-gradient(150deg,#12432F,#08271C)] p-6 text-[#F7EAC5] shadow-2xl sm:p-10">
          <button type="button" autoFocus onClick={() => setSelectedMenu(null)} aria-label={isEn ? "Close menu" : "Închide meniul"} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-amber-300/40 text-xl hover:bg-white/10">×</button>
          <header className="pr-12 text-center">
            <h2 id="menu-dialog-title" className="font-serif text-3xl font-semibold sm:text-4xl">{selectedMenuDisplay.name}</h2>
            <p className="mt-2 font-serif text-lg font-semibold">{selectedMenu.vatPrice} lei {isEn ? "including 11% VAT" : "cu TVA 11% inclus"}</p>
            <p className="mt-1 text-xs italic text-white/55">{isEn ? "Offer available for groups of at least 30 guests" : "Ofertă valabilă pentru minimum 30 de persoane"}</p>
          </header>
          <div className="mt-8">
            <section className="mt-7">
              <h3 className="border-b border-amber-200/25 pb-3 text-xs font-semibold uppercase tracking-[.22em] text-amber-300">{isEn ? "What's included" : "Preparate incluse"}</h3>
              <ul className="mt-2">{selectedMenuDisplay.details.map((item) => <li key={item} className="border-b border-white/[.08] py-3 text-sm leading-relaxed text-white/85"><span className="mr-3 text-amber-300">✦</span>{item}</li>)}</ul>
            </section>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setSelectedMenu(null)} className="min-h-11 rounded-full border border-white/30 px-5 text-xs font-semibold">{isEn ? "Close menu" : "Închide meniul"}</button>
            <a href="#solicitare" onClick={() => setSelectedMenu(null)} className="min-h-11 rounded-full bg-amber-400 px-5 py-3 text-xs font-bold text-[#12261E]">{isEn ? "Enquire about this package" : "Solicită acest pachet"}</a>
          </div>
        </section>
      </div>
    )}
  </main>;
}
