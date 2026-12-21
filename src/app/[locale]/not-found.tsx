"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const isEn = usePathname()?.startsWith("/en") ?? false;

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">{isEn ? "Error 404" : "Eroare 404"}</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-[#12261E] sm:text-5xl">
        {isEn ? "Page not found" : "Nu am găsit pagina"}
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-[#12261E]/70">
        {isEn
          ? "The address may be incorrect or the page may have moved. You can return to Hanu' Berarilor."
          : "Adresa poate fi greșită sau pagina s-a mutat. Te poți întoarce la casele Hanu' Berarilor."}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href={isEn ? "/en" : "/ro"} className="inline-flex min-h-11 items-center rounded-full bg-[#12261E] px-5 text-sm font-semibold text-amber-300">
          {isEn ? "Home" : "Pagina principală"}
        </Link>
      </div>
    </main>
  );
}
