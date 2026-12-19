import type { CityName, LocationId } from "./locations";

export type MenuCategory =
  | "Aperitive" | "Supe" | "Salate" | "Pește" | "Burgeri" | "Feluri principale" | "Mic dejun"
  | "Vită" | "Pasăre" | "Porc" | "Miel" | "Cârnați" | "Garnituri" | "Pâine"
  | "Deserturi" | "Bere" | "Cocktailuri" | "Băuturi fără alcool" | "Vinuri" | "Spirtoase" | "Cafea & ceai";

export type DietaryTag = "Recomandarea Bucătarului" | "Picant" | "Vegetarian" | "De Post" | "Pentru 2+ persoane";

export interface MenuPriceOption { label: string; priceRon: number }
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceRon: number;
  weight: string;
  priceOptions?: MenuPriceOption[];
  category: MenuCategory;
  cities: CityName[];
  locationIds?: LocationId[];
  tags: DietaryTag[];
  allergens: string[];
  allergenNote?: string;
  beerPairing?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Aperitive", "Supe", "Salate", "Pește", "Burgeri", "Feluri principale", "Mic dejun", "Vită", "Pasăre", "Porc", "Miel", "Cârnați", "Garnituri", "Pâine", "Deserturi", "Bere", "Cocktailuri", "Băuturi fără alcool", "Vinuri", "Spirtoase", "Cafea & ceai",
];

const U = ["uranus"] satisfies LocationId[];
const S = ["oprea-soare"] satisfies LocationId[];
const E = ["elena-lupescu"] satisfies LocationId[];
const B = ["București"] satisfies CityName[];
const qr = "Ingredientele și alergenii se verifică în QR-ul din restaurant.";
function item(id: string, name: string, priceRon: number, weight: string, category: MenuCategory, description = "", extra: Partial<MenuItem> = {}): MenuItem {
  return { id, name, priceRon, weight, category, description, cities: B, locationIds: U, tags: [], allergens: [], allergenNote: qr, ...extra };
}

const URANUS_MENU_ITEMS: MenuItem[] = [
  item("icre-crap", "Icre de crap cu mix de măsline", 32, "100 g / 40 g", "Aperitive"),
  item("gustare-vegetariana", "Gustare vegetariană", 52, "300 g", "Aperitive", "Zacuscă, salată de vinete și fasole bătută.", { tags: ["Vegetarian"] }),
  item("fasole-batuta", "Fasole bătută zen", 25, "200 g", "Aperitive", "Servită cu tartar de gogonele.", { tags: ["De Post"] }),
  item("salata-vinete", "Salată de vinete RHB", 34, "230 g", "Aperitive", "Vinete coapte pe jar cu ardei copt și tahini."),
  item("bulz-montan", "Bulz montan", 35, "370 g", "Aperitive", "Bulz crocant cu cârnăciori, mirodenii și brânză de burduf."),
  item("branzeturi-mezeluri", "Brânzeturi și mezeluri", 99, "400 g", "Aperitive", "Selecție de brânzeturi, mezeluri și măsline.", { tags: ["Pentru 2+ persoane"] }),
  item("hummus", "Special Hummus", 39, "200 g", "Aperitive", "Hummus cu ciuperci crocante și roșii prospete.", { tags: ["De Post"] }),
  item("branza-crocanta", "Brânză crocantă", 35, "250 g", "Aperitive"),
  item("antreuri-calde", "Antreuri calde de sufragerie", 99, "465 g", "Aperitive", "Bulete de cașcaval, chifteluțe, ciuperci umplute și murături.", { tags: ["Pentru 2+ persoane"] }),
  item("sferrate", "ȘfeRățee®", 44, "150 g", "Aperitive", "Bulete crocante din carne de rață cu cremă de brânză și rodie."),
  item("adevaratul-cascaval", "Adevăratul Cașcaval", 39, "200 g", "Aperitive"),
  item("metru-carnati", "Metru de cărnăți", 198, "1,67 kg", "Feluri principale", "4 tipuri de cârnați, murături și salată de sfeclă.", { tags: ["Pentru 2+ persoane"] }),
  item("metru-mici", "Metru de mici", 234, "2,37 kg", "Feluri principale", "Mici cu cartofi prăjiți, murături și hrean.", { tags: ["Pentru 2+ persoane"] }),
  item("metru-porc", "Metru de porc", 244, "2,17 kg", "Feluri principale", "Coaste, ceafă, cârnați, ciolan și garnituri.", { tags: ["Pentru 2+ persoane"] }),
  item("ciorba-taraneasca", "Ciorbă țărănească de porc", 31, "70 g / 350 g", "Supe"),
  item("bors-cocos", "Borș de cocoș autentic", 35, "40 g / 350 g", "Supe"),
  item("ciorba-burta", "Ciorbă de burtă", 41, "70 g / 350 g", "Supe"),
  item("supa-gulas", "Supă Gulaș", 39, "350 g", "Supe", "Rețeta originală Becker Bräu din 1996."),
  item("supa-crema-legume", "Supă cremă de legume", 28.5, "350 g", "Supe", "Preparată din legume de sezon.", { tags: ["Vegetarian"] }),
  item("salata-avocado", "Salată cu avocado", 46, "300 g", "Salate"),
  item("salata-camembert", "Salată cu Camembert crocant", 46, "226 g", "Salate"),
  item("salata-greceasca", "Salată grecească", 47, "520 g", "Salate", "Roșii, castraveți, ardei, măsline, ceapă roșie și feta."),
  item("salata-rata", "Salată cu rață", 55, "248 g", "Salate"),
  item("dorada", "File de doradă pus pe jar", 72, "140 g", "Pește"),
  item("pastrav", "Păstrăv franțuzesc", 68, "295 g", "Pește", "Cu risotto de țelină și sos lemon butter."),
  item("somon", "Rondele de somon fripte", 80, "220 g", "Pește"),
  item("saramura-crap", "Saramură de crap", 72, "700 g", "Pește", "Cu mămăligă."),
  item("burger-wagyu", "Burger Wagyu", 89, "500 g", "Burgeri", "Cu sos special, brânză Cheddar, cartofi prăjiți și salată Coleslaw."),
  item("smash-burger", "Smash Burger", 75, "550 g", "Burgeri", "Black Angus, Cheddar, castraveți murați, sos special și Coleslaw."),
  item("burger-avocado", "Burger cu avocado", 57, "455 g", "Burgeri", "Cu sos chili și cartofi prăjiți.", { tags: ["Picant"] }),
  item("sarmale", "Sarmale", 75, "250 g / 250 g", "Feluri principale", "Cu ardei iute și mămăligă."),
  item("cartofi-nu-ma-uita", "Cartofi «Nu mă uita»", 46, "450 g", "Feluri principale", "Cartofi copți cu unt și brânză, smântână și ceapă verde."),
  item("ciulama", "Ciulama", 49.5, "150 g / 200 g / 300 g", "Feluri principale", "Rețeta casei cu pui, ciuperci și mămăligă."),
  item("snitel-pui", "Șnițel de pui", 44, "190 g", "Pasăre"),
  item("tigaie-picanta", "Tigaie picantă", 53, "240 g", "Feluri principale", "Ceafă de porc, piept de pui și carne de vită cu legume.", { tags: ["Picant"] }),
  item("platou-carne-co", "Platou Carne & Co.", 102, "940 g", "Feluri principale", "Piept de pui, ceafă de porc, pulpă de curcan, mici și cârnați.", { tags: ["Pentru 2+ persoane"] }),
  item("platou-gloria", "Platou Gloria Berii", 110, "860 g", "Feluri principale", "Cârnați, mici, crispy de pui și cartofi prăjiți.", { tags: ["Pentru 2+ persoane"] }),
  item("mititei-doc", "Mititei DOC", 12, "60 g", "Cârnați", "Ediție specială după rețeta proprie."),
  item("carnati-bere", "Cârnați de bere", 34, "180 g", "Cârnați", "Ca în Ploieștiul de odinioară."),
  item("antricot-angus", "Antricot Angus de Uruguay", 171, "200 g", "Vită"),
  item("coaste-vita", "Coaste de vită", 132, "330 g", "Vită"),
  item("snitel-vita", "Șnițel din vrăbioară de vită", 63, "205 g", "Vită"),
  item("rasol-vitel", "Rasol de vițel", 91, "400 g", "Vită"),
  item("aripioare", "Aripioare de pui crocante", 54, "450 g", "Pasăre", "Cu sos de usturoi și iaurt, servite cu cartofi prăjiți."),
  item("pulpa-rata-1", "Pulpe de rață · Volumul 1", 104, "540 g", "Pasăre", "Gătite la cuptor, cu varză călită."),
  item("pulpa-rata-2", "Pulpe de rață · Volumul 2", 75, "350 g", "Pasăre", "Cu piure cu trufe și sos de rodie."),
  item("pulpa-curcan", "Pulpă de curcan", 46, "160 g", "Pasăre", "Marinată și gătită la grătar."),
  item("piept-pui", "Piept de pui", 43, "140 g", "Pasăre", "La grătar, asezonat."),
  item("ciolan-porc", "Ciolan de porc", 184, "1,55 kg", "Porc", "Cu varză călită, hrean și mămăligă."),
  item("coaste-bbq", "Coastele BBQ", 107, "710 g", "Porc", "Cu sos BBQ făcut în casă și cartofi prăjiți."),
  item("ceafa-porc", "Ceafă de porc pe jar", 45.5, "160 g", "Porc"),
  item("friptura-berarului", "Friptura Berarului", 82, "700 g", "Porc", "Cu cartofi cu rozmarin și salată de varză albă."),
  item("carnea-garnita", "Carnea la găniță", 92, "650 g", "Porc", "Carne și cârnați de porc păstrate în untură."),
  item("obraz-porc", "Obraz de porc confiat", 98, "420 g", "Porc", "Cu piure de cartofi cu trufe și bacon."),
  item("creier-porc", "Creier de porc pane", 49.5, "315 g", "Porc"),
  item("cotlet-berbecut", "Cotlet de berbecuț", 105, "410 g", "Miel", "Cu mămăligă, parmezan și bacon."),
  item("pastrama-oaie", "Pastramă de oaie la tigaie", 77, "450 g", "Miel", "Cu vin și usturoi, servită cu mămăligă."),
  item("carnati-plescoi", "Cârnați de Pleșcoi", 44, "130 g", "Cârnați"),
  item("carnati-sibieni", "Cârnați sibieni", 40.5, "180 g", "Cârnați"),
  item("carnati-kasekrainer", "Cârnați Kăsekrainer", 47, "180 g", "Cârnați"),
  item("piure", "Piure de cartofi", 20.5, "250 g", "Garnituri", "Preparat din cartofi proaspeți.", { tags: ["Vegetarian"] }),
  item("orez-legume", "Orez cu legume", 18, "250 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["Vegetarian"] }),
  item("mamaliga", "Mămăligă", 9.5, "300 g", "Garnituri", "Preparată din mălai.", { tags: ["De Post"] }),
  item("ciuperci-sote", "Ciuperci sote", 25, "200 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["Vegetarian"] }),
  item("cartofi-prajiti", "Cartofi prăjiți proaspeți", 20, "200 g", "Garnituri", "Preparat din cartofi proaspeți.", { tags: ["De Post"] }),
  item("cartofi-rozmarin", "Cartofi cu rozmarin", 19.5, "200 g", "Garnituri", "Preparat din cartofi proaspeți.", { tags: ["De Post"] }),
  item("varza-calita", "Varză călită", 21, "250 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["De Post"] }),
  item("radacinoase", "Rădăcinoase", 21.5, "250 g", "Garnituri", "Morcovi, sfeclă, păstârnac și țelină.", { tags: ["De Post"] }),
  item("sparanghel", "Sparanghel tras în unt", 43, "100 g", "Garnituri"),
  item("salata-sfecla", "Salată de sfeclă roșie", 18, "210 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["De Post"] }),
  item("salata-asortata", "Salată asortată", 18, "200 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["De Post"] }),
  item("ardei-copti", "Ardei copți în casă", 29, "150 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["De Post"] }),
  item("salata-varza", "Salată de varză", 15.5, "150 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["De Post"] }),
  item("muraturi", "Murături asortate", 17.5, "200 g", "Garnituri", "Preparat din legume proaspete.", { tags: ["De Post"] }),
  item("paine-mare", "Pâine mare", 19, "400 g", "Pâine"),
  item("paine-mica", "Pâine mică", 10, "200 g", "Pâine"),
  item("papanasi", "Papanași", 51, "400 g", "Deserturi", "Specialitatea noastră cu smântână și dulceață de casă."),
  item("tort-mere", "Tort de mere", 39, "320 g", "Deserturi", "Cu vanilie și pecan."),
  item("cheesecake", "Cheesecake", 42, "200 g", "Deserturi", "Cu fructe de pădure și înghețată."),
  item("profiterol", "Profiterol", 48, "350 g", "Deserturi", "Rețetă din 1932."),
  item("inghetata", "Înghețată asortată", 38, "180 g", "Deserturi", "Înghețată artizanală, realizată în laboratorul nostru."),
  item("crumble-prune", "Crumble de prune", 47, "400 g", "Deserturi", "Cu înghețată de vanilie și sos de vanilie."),
  item("tort-joffre", "Tort Joffre 2.0", 40, "190 g", "Deserturi", "Ciocolată, rom și portocală."),
  item("crepes-suzette", "Crêpes Suzette au Grand Marnier", 52, "190 g", "Deserturi", "Rețetă tradițională franțuzească."),
  item("hocus-pocus", "Hocus Pocus", 49, "200 g", "Deserturi", "Desert de mango fără zahăr adăugat."),
  item("aperol-spritz", "Aperol Spritz", 47, "180 ml", "Cocktailuri"),
  item("sarti-spritz", "Sarti Spritz", 49, "180 ml", "Cocktailuri"),
  item("campari-spritz", "Campari Spritz", 45, "180 ml", "Cocktailuri"),
  item("crodino", "Crodino", 38, "180 ml", "Cocktailuri", "Aperitiv nealcoolic."),
  item("cuba-libre", "Cuba Libre", 40, "240 ml", "Cocktailuri"),
  item("mojito", "Mojito", 41.5, "180 ml", "Cocktailuri"),
  item("hugo", "Hugo", 42, "250 ml", "Cocktailuri"),
  item("negroni", "Negroni", 42, "75 ml", "Cocktailuri"),
  item("limonada-miere", "Limonadă cu miere", 29.5, "400 ml", "Băuturi fără alcool"),
  item("limonada-catina", "Limonadă de cătină", 32.5, "400 ml", "Băuturi fără alcool"),
  item("limonada-zmeura", "Citronadă cu zmeură", 32.5, "400 ml", "Băuturi fără alcool"),
  item("limonada-mango", "Limonadă cu mango", 32.5, "400 ml", "Băuturi fără alcool"),
  item("ice-tea", "Ice Tea artizanal", 26, "400 ml", "Băuturi fără alcool"),
  item("virgin-mojito", "Virgin Mojito", 27, "250 ml", "Băuturi fără alcool"),
  item("pepsi", "Pepsi Cola", 17.5, "250 ml", "Băuturi fără alcool"),
  item("apa-aqua", "Aqua Carpatica plată / minerală", 16, "330 ml", "Băuturi fără alcool"),
  item("red-bull", "Red Bull", 26, "250 ml", "Băuturi fără alcool"),
  item("ursus-tank", "Ursus la Tank", 27, "500 ml", "Bere"),
  item("ursus-nefiltrata", "Ursus nefiltrată de grâu", 28, "400 ml", "Bere"),
  item("kozel-lager", "Kozel Lager Premium", 23.5, "500 ml", "Bere"),
  item("kozel-dark", "Kozel Dark", 23.5, "500 ml", "Bere"),
  item("pilsner", "Pilsner Urquell", 30.5, "500 ml", "Bere"),
  item("peroni", "Peroni Nastro Azzurro", 24, "330 ml", "Bere"),
  item("ursus-zero", "Ursus Premium 0.0", 22, "330 ml", "Bere"),
  item("azuga-helles", "Azuga Helles", 29.5, "500 ml", "Bere"),
  item("vinuri-pahar", "Vinuri la pahar", 19.5, "150 ml", "Vinuri", "Selecții disponibile în funcție de soi.", { priceOptions: [{ label: "150 ml", priceRon: 19.5 }, { label: "750 ml", priceRon: 85 }] }),
  item("prosecco", "Prosecco Extra Dry", 22, "125 ml", "Vinuri", "Serena, Veneto, Italia.", { priceOptions: [{ label: "125 ml", priceRon: 22 }, { label: "750 ml", priceRon: 120 }] }),
  item("negru-purcari", "Negru de Purcari", 255, "750 ml", "Vinuri"),
  item("espresso", "Espresso", 16.5, "", "Cafea & ceai"),
  item("cappuccino", "Cappuccino", 22, "", "Cafea & ceai"),
  item("ceai", "Ceai Julius Meinl Bio", 25, "500 ml", "Cafea & ceai", "Selecție de infuzii."),
  item("palinca-prune", "Pălincă de prune Bran", 26, "40 ml", "Spirtoase"),
  item("tuica-bran", "Țuică Bran", 24, "40 ml", "Spirtoase"),
  item("vodka-absolut", "Vodka Absolut", 25, "40 ml", "Spirtoase"),
  item("jack-daniels", "Jack Daniel’s", 32.5, "40 ml", "Spirtoase"),
];

const OPREA_SOARE_PRICE_OVERRIDES: Record<string, number> = {
  "icre-crap": 33, "gustare-vegetariana": 54, "fasole-batuta": 26, "salata-vinete": 35, "bulz-montan": 36.5,
  "branza-crocanta": 36, "adevaratul-cascaval": 40.5, "metru-mici": 239, "metru-porc": 249,
  "ciorba-taraneasca": 32, "bors-cocos": 36, "salata-avocado": 47, "salata-camembert": 48, "salata-greceasca": 48,
  dorada: 74, pastrav: 69.5, "saramura-crap": 74, "burger-wagyu": 92, "smash-burger": 78, "burger-avocado": 59,
  sarmale: 78, "cartofi-nu-ma-uita": 48, "snitel-pui": 46, "platou-carne-co": 104, "platou-gloria": 112,
  "antricot-angus": 174, "snitel-vita": 65, "rasol-vitel": 93, "ciolan-porc": 187, "coaste-bbq": 109,
  "carnea-garnita": 94, "cotlet-berbecut": 109, "pastrama-oaie": 79, piure: 21, "orez-legume": 18.5,
  "ciuperci-sote": 26, "cartofi-prajiti": 20.5, "cartofi-rozmarin": 20.5, "varza-calita": 22,
  radacinoase: 22, "salata-sfecla": 18.5, "salata-asortata": 18.5, "ardei-copti": 30, "salata-varza": 16,
  muraturi: 18, "tort-mere": 41, cheesecake: 43, profiterol: 49, inghetata: 39, "tort-joffre": 42,
  "crepes-suzette": 54, "hocus-pocus": 51, "aperol-spritz": 48, "disaronno-sour": 46.5, hugo: 43.5,
  "limonada-miere": 29.5, "apa-aqua-750": 26.5,
  "espresso-latte": 22.5, "flat-white": 24, americano: 15, cappuccino: 22.5, "ciocolata-calda": 22,
  "ursus-tank": 27.5, "kozel-lager": 24, "kozel-dark": 24, pilsner: 31, peroni: 25, "ursus-zero": 22.5,
  "jack-daniels": 33.5,
};

const OPREA_SOARE_UNAVAILABLE_ITEMS = new Set(["ursus-nefiltrata"]);
const sharedMenuItems = URANUS_MENU_ITEMS
  .filter((menuItem) => !OPREA_SOARE_UNAVAILABLE_ITEMS.has(menuItem.id))
  .map((menuItem) => ({
    ...menuItem,
    id: `${menuItem.id}-oprea-soare`,
    locationIds: S,
    priceRon: OPREA_SOARE_PRICE_OVERRIDES[menuItem.id] ?? menuItem.priceRon,
  }));

const OPREA_SOARE_BREAKFAST: MenuItem[] = [
  item("soare-sandwich-pui", "Sandwich cu piept de pui", 34, "350 g", "Mic dejun", "Piept de pui la grătar, legume, pâine și parmezan.", { locationIds: S }),
  item("soare-mic-dejun-vegetarian", "Mic dejun vegetarian", 32, "250 g", "Mic dejun", "Avocado, năut, tofu, hummus, legume și pâine.", { locationIds: S, tags: ["Vegetarian"] }),
  item("soare-oua-guacamole", "Ouă cu pâine și guacamole", 31, "230 g", "Mic dejun", "Ouă, guacamole, muguri de pin și pâine.", { locationIds: S }),
  item("soare-oua-somon", "Ouă și somon", 35, "230 g", "Mic dejun", "Ouă poșate, somon afumat, spanac și pâine.", { locationIds: S }),
  item("soare-oua-omleta", "Ouă ochiuri sau omletă", 34, "400 g", "Mic dejun", "Cu șuncă de Praga, cașcaval, roșii și pâine.", { locationIds: S }),
];

const ELENA_LUPESCU_UNAVAILABLE_ITEMS = new Set(["ursus-tank", "ursus-nefiltrata"]);
const elenaLupescuSharedMenuItems = URANUS_MENU_ITEMS
  .filter((menuItem) => !ELENA_LUPESCU_UNAVAILABLE_ITEMS.has(menuItem.id))
  .map((menuItem) => ({
    ...menuItem,
    id: `${menuItem.id}-elena-lupescu`,
    locationIds: E,
  }));

const ELENA_LUPESCU_BREAKFAST: MenuItem[] = OPREA_SOARE_BREAKFAST.map((menuItem) => ({
  ...menuItem,
  id: menuItem.id.replace("soare-", "elena-"),
  locationIds: E,
}));

const ELENA_LUPESCU_BEER: MenuItem[] = [
  item("metru-berea-casei", "Metru Berea Casei", 180, "4 l", "Bere", "Disponibil la Casa Oprea Soare și Casa Elena Lupescu.", { locationIds: [...S, ...E] }),
  item("metru-ursus-tank", "Metru Ursus la Tank", 198, "5 l", "Bere", "Disponibil la Uranus și Casa Oprea Soare.", { locationIds: U }),
  item("metru-ursus-nefiltrata", "Metru Ursus nefiltrată de grâu", 224, "4 l", "Bere", "Disponibil la Uranus.", { locationIds: U }),
  item("metru-ursus-premium", "Metru Ursus Premium", 151, "4 l", "Bere", "Disponibil la Casa Elena Lupescu.", { locationIds: E }),
  item("elena-ursus-premium-draft", "Ursus Premium la halbă", 19.5, "400 ml", "Bere", "Disponibil la Casa Elena Lupescu.", { locationIds: E }),
];

const OPREA_SOARE_METER_PRICE_VARIANT: MenuItem = item(
  "metru-ursus-tank-oprea-soare",
  "Metru Ursus la Tank",
  205,
  "5 l",
  "Bere",
  "Disponibil la Uranus și Casa Oprea Soare.",
  { locationIds: S },
);

export const MENU_ITEMS: MenuItem[] = [
  ...URANUS_MENU_ITEMS,
  ...sharedMenuItems,
  ...OPREA_SOARE_BREAKFAST,
  OPREA_SOARE_METER_PRICE_VARIANT,
  ...elenaLupescuSharedMenuItems,
  ...ELENA_LUPESCU_BREAKFAST,
  ...ELENA_LUPESCU_BEER,
];
