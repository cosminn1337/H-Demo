/**
 * Traduceri EN pentru pagina principală (meniu evidențiat și carduri de locații).
 * Modul folosit doar de Server Components, ca să nu intre în bundle-ul clientului.
 */

export const MENU_CATEGORY_EN: Record<string, string> = { "Aperitive": "Starters", "Supe": "Soups", "Salate": "Salads", "Pește": "Fish", "Burgeri": "Burgers", "Feluri principale": "Main courses", "Mic dejun": "Breakfast", "Vită": "Beef", "Pasăre": "Poultry", "Porc": "Pork", "Miel": "Lamb", "Cârnați": "Sausages", "Garnituri": "Sides", "Pâine": "Bread", "Deserturi": "Desserts", "Bere": "Beer", "Cocktailuri": "Cocktails", "Băuturi fără alcool": "Soft drinks", "Vinuri": "Wines", "Spirtoase": "Spirits", "Cafea & ceai": "Coffee & tea" };

export const MENU_NAME_EN: Record<string, string> = { "Metru de mici": "Romanian Mici Sharing Platter", Sarmale: "Romanian Cabbage Rolls", "Brânzeturi și mezeluri": "Cheese & Charcuterie Board", "Antreuri calde de sufragerie": "Warm Sharing Starters" };

export const MENU_DESCRIPTION_EN: Record<string, string> = { "metru-mici": "Grilled Romanian mici served with fries, pickles and horseradish.", sarmale: "Romanian cabbage rolls served with polenta and a little chilli.", "burger-wagyu": "With our house sauce, Cheddar, fries and coleslaw.", "ciolan-porc": "Slow-cooked pork knuckle with braised cabbage, horseradish and polenta.", "metru-carnati": "Four kinds of sausages, pickles and beet salad.", "metru-porc": "Ribs, pork neck, sausages, pork knuckle and sides.", "platou-carne-co": "Chicken breast, pork neck, turkey, mici and sausages.", "platou-gloria": "Sausages, mici, crispy chicken and fries.", "branzeturi-mezeluri": "A generous selection of cheeses, cured meats and olives.", "antreuri-calde": "Cheese bites, meatballs, stuffed mushrooms and pickles." };

export const MENU_BEER_PAIRING_EN: Record<string, string> = { "metru-mici": "Ursus Premium lager — balanced and refreshing with grilled mici.", "burger-wagyu": "Peroni Nastro Azzurro — a light lager with a clean finish.", sarmale: "Kozel Dark — subtle malt notes complement the polenta.", "ciolan-porc": "Ursus Black — dark beer with roasted malt notes." };

export const HOME_LOCATION_TAGLINE_EN: Record<string, string> = {
  uranus: "A historic gastronomic brewery, known for generous platters and lively evenings.",
  "oprea-soare": "A landmark house in the heart of Bucharest, where history meets the table.",
  "elena-lupescu": "An elegant villa with a garden, made for memorable gatherings.",
  "palatul-mikes": "A historic palace in Cluj, welcoming guests with a distinctive atmosphere.",
};

/** Aceeași transformare ca înainte în HomeLocationCard (comportament păstrat identic). */
export function translateHoursToEnglish(display: string): string {
  return display.replaceAll("Duminică", "Sunday").replaceAll("Luni", "Monday").replaceAll("Marți", "Tuesday").replaceAll("Miercuri", "Wednesday").replaceAll("Joi", "Thursday").replaceAll("Vineri", "Friday").replaceAll("Sâmbătă", "Saturday").replaceAll("Dum", "Sun").replaceAll("Mar", "Tue").replaceAll("Mie", "Wed").replaceAll("Joi", "Thu").replaceAll("Vin", "Fri").replaceAll("Sâm", "Sat");
}

export function translateCityToEnglish(city: string): string {
  return city === "București" ? "Bucharest" : city;
}
