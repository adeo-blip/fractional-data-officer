"use client";

import { useLanguageStore } from "@/store";
import { translate, type Locale } from "@/i18n/translations";

export function useI18n() {
  const locale = useLanguageStore((s) => s.locale);
  const setLocale = useLanguageStore((s) => s.setLocale);

  const t = (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars);

  return { t, locale, setLocale, localeCode: locale };
}

export type { Locale };
