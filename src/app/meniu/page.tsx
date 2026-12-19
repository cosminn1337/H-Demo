import type { Metadata } from "next";
import Link from "next/link";
import { MENU_ITEMS } from "@/data/menu";
import { MenuExplorer } from "@/components/menu/MenuExplorer";

export const metadata: Metadata = {
  title: "Meniu & Pairing | Hanu' Berarilor",
  description:
    "Explorează meniul Hanu' Berarilor cu filtre pe oraș (București și Cluj-Napoca), alergeni, opțiuni vegetariene/de post și recomandări de bere la halbă.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header editorial */}
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#12261E]/15 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Berărie Gastronomică · Meniu HTML interactiv
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#12261E] sm:text-5xl">
            Bucate de casă &amp; pairing de bere
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#12261E]/75 sm:text-base">
            Înlocuiește PDF-urile greu de citit pe mobil cu un meniu filtrabil pe oraș, categorii
            și alergeni, unde poți nota preparatele preferate înainte de rezervare.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/restaurante"
            className="rounded-xl border border-[#12261E]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#12261E] hover:bg-[#FAF7F2]"
          >
            Vezi cele 4 locații
          </Link>
          <Link
            href="/rezervari"
            className="rounded-xl bg-[#12261E] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-300 hover:bg-[#1B382C]"
          >
            Rezervă o masă
          </Link>
        </div>
      </div>

      <MenuExplorer items={MENU_ITEMS} />
    </div>
  );
}