/**
 * Traduceri EN pentru promoțiile afișate pe pagina principală.
 * Modul folosit doar de Server Components, ca să nu intre în bundle-ul clientului.
 */
export interface PromotionEnglish {
  title: string;
  summary: string;
  badge: string;
  highlight?: string;
}

export const PROMOTION_EN: Record<string, PromotionEnglish> = {
  "craciun-2026": { title: "Christmas Parties 2026", summary: "Festive menus, open bar and team party packages for groups of 30 or more.", badge: "Featured · seasonal", highlight: "Menu + Open Bar · from 299 lei + VAT" },
  "winter-moments-2027": { title: "Winter Moments 2027", summary: "10% off event menus and a reduced deposit of 20% for weddings, christenings and corporate events in January–February 2027 (minimum 30 guests).", badge: "Events", highlight: "10% off · 20% deposit" },
  "revelion-2027": { title: "New Year's Eve 2027 at the Han", summary: "Celebrate with live music, a festive menu and a full drinks package at our Bucharest locations.", badge: "Seasonal", highlight: "Limited availability" },
  "out4food-cashback": { title: "OUT4FOOD — Cashback on every visit", summary: "Three loyalty tiers for Hanu' Berarilor guests: Silver 8%, Gold 10% and Ambassador 12% cashback.", badge: "Loyalty", highlight: "8% / 10% / 12% cashback" },
  pranzeala: { title: "Lunch at the Han", summary: "A lunch menu made for the office break, served quickly at our Bucharest locations.", badge: "Lunch", highlight: "Monday – Friday" },
  "meniul-zilei-cluj": { title: "Daily Menu at Palatul Mikes, Cluj", summary: "A dedicated lunch offer in Piața Muzeului, with freshly prepared soup and main course every day.", badge: "Cluj-Napoca", highlight: "Monday – Friday" },
};
