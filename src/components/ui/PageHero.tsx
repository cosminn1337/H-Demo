import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  detail?: ReactNode;
}

export function PageHero({ eyebrow, title, description, actions, detail }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#12261E] text-[#FAF7F2]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-56 -z-10 h-[34rem] w-[34rem] rounded-full border border-amber-300/10 sm:-right-20" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-36 -z-10 h-[24rem] w-[24rem] rounded-full border border-amber-300/10" />
      <div className="mx-auto grid max-w-7xl gap-7 px-4 py-11 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-[11px]">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7">{description}</p>
        </div>
        {(actions || detail) && (
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            {detail && <div className="mr-1 text-xs text-white/70">{detail}</div>}
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}
