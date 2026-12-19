import { CityName, LocationId } from "./locations";

export type MenuCategory =
  | "Aperitive"
  | "Grătar & Cărnuri"
  | "Specialități"
  | "De Post / Vegetarian"
  | "Deserturi"
  | "Bere & Băuturi";

export type DietaryTag = "Recomandarea Bucătarului" | "Picant" | "Vegetarian" | "De Post" | "Pentru 2+ persoane";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceRon: number;
  weight: string;
  category: MenuCategory;
  cities: CityName[];
  /**
   * Confirmed restaurant availability. Undefined means the item is still part
   * of the city-level demo menu and must not be presented as location-verified.
   */
  locationIds?: LocationId[];
  tags: DietaryTag[];
  allergens: string[];
  beerPairing?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Aperitive",
  "Grătar & Cărnuri",
  "Specialități",
  "De Post / Vegetarian",
  "Deserturi",
  "Bere & Băuturi",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "platou-berarului",
    name: "Platoul Berarului",
    description:
      "Mici, cârnați de casă, ceafă de porc la grătar, coaste rumenite, cartofi zdrobiți cu usturoi și murături asortate.",
    priceRon: 149,
    weight: "1.2 kg",
    category: "Grătar & Cărnuri",
    cities: ["București", "Cluj-Napoca"],
    tags: ["Recomandarea Bucătarului", "Pentru 2+ persoane"],
    allergens: ["Muștar", "Gluten"],
    beerPairing: "HB Blondă nefiltrată la halbă (500 ml)",
  },
  {
    id: "mici-casa",
    name: "Mici de Casă (4 buc.)",
    description:
      "Preparat clasic de berărie din amestec de vită și porc, serviți cu muștar de casă și pâine proaspătă de vatră.",
    priceRon: 38,
    weight: "280 g",
    category: "Grătar & Cărnuri",
    cities: ["București", "Cluj-Napoca"],
    tags: ["Recomandarea Bucătarului"],
    allergens: ["Muștar", "Gluten"],
    beerPairing: "HB Pilsner la draft (400 ml)",
  },
  {
    id: "rata-varza",
    name: "Pulpă de Rață Confitată",
    description:
      "Gătită lent până devine fragedă, servită cu varză călită cu chimen și mămăliguță caldă.",
    priceRon: 78,
    weight: "420 g",
    category: "Specialități",
    cities: ["București", "Cluj-Napoca"],
    tags: ["Recomandarea Bucătarului"],
    allergens: [],
    beerPairing: "Bere brună arămie (500 ml)",
  },
  {
    id: "zacusca-vinete",
    name: "Trio de Aperitive Tradiționale",
    description:
      "Salată de vinete coapte pe jar, zacuscă de casă și fasole bătută cu ceapă caramelizată, alături de lipie caldă.",
    priceRon: 44,
    weight: "350 g",
    category: "De Post / Vegetarian",
    cities: ["București", "Cluj-Napoca"],
    tags: ["Vegetarian", "De Post"],
    allergens: ["Gluten"],
    beerPairing: "HB Blondă fără alcool (500 ml)",
  },
  {
    id: "ciorba-ardeal",
    name: "Ciorbă de Fasole în Pâine",
    description:
      "Rețetă tradițională aromată cu afumătură și tarhon, servită în pâine de casă coaptă pe vatră.",
    priceRon: 36,
    weight: "450 g",
    category: "Aperitive",
    cities: ["Cluj-Napoca", "București"],
    tags: ["Recomandarea Bucătarului"],
    allergens: ["Gluten", "Țelină"],
    beerPairing: "HB Arămie la halbă (400 ml)",
  },
  {
    id: "coaste-picante",
    name: "Coaste de Porc Glazurate Picante",
    description:
      "Marinate în sos de bere brună, miere și fulgi de ardei iute, cu cartofi wedges și sos usturoiat.",
    priceRon: 72,
    weight: "550 g",
    category: "Grătar & Cărnuri",
    cities: ["București"],
    tags: ["Picant"],
    allergens: ["Gluten", "Lactoză"],
    beerPairing: "IPA artizanală (330 ml)",
  },
  {
    id: "papanasi",
    name: "Papanași Fierți & Prăjiți cu Smântână",
    description:
      "Serviți calzi cu smântână grasă de casă și dulceață de afine sau vișine.",
    priceRon: 34,
    weight: "280 g",
    category: "Deserturi",
    cities: ["București", "Cluj-Napoca"],
    tags: ["Vegetarian", "Recomandarea Bucătarului"],
    allergens: ["Gluten", "Lactoză", "Ouă"],
    beerPairing: "Stout cu note de cacao (330 ml)",
  },
  {
    id: "hb-blonda-draft",
    name: "Bere HB Blondă la Halbă",
    description:
      "Bere proaspătă, echilibrată, cu spumă cremoasă și note ușoare de malț și hamei.",
    priceRon: 19,
    weight: "500 ml",
    category: "Bere & Băuturi",
    cities: ["București", "Cluj-Napoca"],
    tags: ["Vegetarian", "De Post"],
    allergens: ["Gluten"],
  },
];
