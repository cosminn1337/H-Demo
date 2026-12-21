"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LocaleContext, type Locale } from "@/lib/locale-context";

export function LocaleProvider({
  children,
  initialLocale = "ro",
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const locale: Locale = pathname?.startsWith("/en") ? "en" : initialLocale;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale: (nextLocale: Locale) => {
        if (nextLocale === locale) return;
        document.documentElement.lang = nextLocale;
        const withoutLocale = pathname?.replace(/^\/(ro|en)(?=\/|$)/, "") || "";
        router.push(`/${nextLocale}${withoutLocale}`);
      },
    }),
    [locale, pathname, router]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
