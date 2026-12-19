"use client";

interface ErrorPageProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">A apărut o problemă</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-[#12261E]">Pagina nu s-a încărcat</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-[#12261E]/70">Încearcă din nou. Dacă problema persistă, revino la pagina principală sau contactează restaurantul.</p>
      <button type="button" onClick={retry} className="mt-7 inline-flex min-h-11 items-center rounded-full bg-[#12261E] px-5 text-sm font-semibold text-amber-300">Încearcă din nou</button>
    </main>
  );
}
