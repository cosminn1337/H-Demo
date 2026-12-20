import { CityName } from "./locations";

export type PromotionStatus = "active" | "seasonal" | "archived";

export interface Promotion {
  id: string;
  title: string;
  summary: string;
  badge: string;
  status: PromotionStatus;
  cities: CityName[];
  validUntil?: string; // format ISO YYYY-MM-DD
  highlight?: string;
  detailHref?: string;
  featured?: boolean;
}

export const PROMOTIONS: Promotion[] = [
  {
    id: "craciun-2026",
    title: "Petreceri de Crăciun 2026",
    summary: "Pachete festive cu meniu, open bar și opțiuni pentru petreceri de echipă, de la 30 de persoane.",
    badge: "În prim-plan · sezonier",
    status: "seasonal",
    cities: ["București"],
    detailHref: "/oferte-craciun",
    featured: true,
    highlight: "Meniu + Open Bar · de la 299 lei + TVA",
  },
  {
    id: "winter-moments-2027",
    title: "Winter Moments 2027",
    summary:
      "Reducere 10% la meniul de eveniment (food & drinks) și avans redus de la 30% la 20% pentru nunți, botezuri și corporate în ianuarie–februarie 2027 (minim 30 persoane).",
    badge: "Evenimente",
    status: "seasonal",
    cities: ["București", "Cluj-Napoca"],
    validUntil: "2027-02-15",
    highlight: "-10% meniu · avans 20%",
    detailHref: "/evenimente",
    featured: true,
  },
  {
    id: "revelion-2027",
    title: "Revelion 2027 la Han",
    summary:
      "Petrecere cu muzică live, meniu festiv și pachet complet de băuturi în locațiile din București.",
    badge: "Sezonier",
    status: "seasonal",
    cities: ["București"],
    validUntil: "2026-12-31",
    highlight: "Locuri limitate",
    detailHref: "/promotii/revelion-2027",
    featured: true,
  },
  {
    id: "out4food-cashback",
    title: "OUT4FOOD — Cashback la fiecare vizită",
    summary:
      "3 praguri de fidelizare pentru oaspeții Hanu' Berarilor: Silver 8%, Gold 10% și Ambassador 12% cashback.",
    badge: "Fidelizare",
    status: "active",
    cities: ["București", "Cluj-Napoca"],
    highlight: "8% / 10% / 12% cashback",
  },
  {
    id: "pranzeala",
    title: "Hai la o Prânzeală",
    summary:
      "Meniu de prânz gândit pentru pauza de birou, servit rapid în locațiile din București.",
    badge: "Prânz",
    status: "active",
    cities: ["București"],
    highlight: "Luni – Vineri",
  },
  {
    id: "meniul-zilei-cluj",
    title: "Meniul Zilei Palatul Mikes Cluj",
    summary:
      "Ofertă dedicată de prânz în Piața Muzeului, cu ciorbă și fel principal proaspăt gătite zilnic.",
    badge: "Cluj-Napoca",
    status: "active",
    cities: ["Cluj-Napoca"],
    highlight: "Luni – Vineri",
  },
  {
    id: "meniu-de-post",
    title: "Meniu de Post",
    summary:
      "Preparate tradiționale românești fără ingrediente de origine animală, disponibile în toate berăriile.",
    badge: "Sezonier",
    status: "seasonal",
    cities: ["București", "Cluj-Napoca"],
  },
  {
    id: "martea-berii-2023",
    title: "Marțea Berii (arhivă)",
    summary: "Campanie veche păstrată doar în arhiva de referință pentru transparență editorială.",
    badge: "Arhivat",
    status: "archived",
    cities: ["București"],
    validUntil: "2023-12-31",
  },
];
