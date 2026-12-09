'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { LANG_COOKIE, dirFor, makeT } from '@/lib/i18n';

const LanguageContext = createContext(null);

export default function LanguageProvider({ lang, children }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const setLang = useCallback(
    (next) => {
      if (next === lang) return;
      document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.lang = next;
      document.documentElement.dir = dirFor(next);
      startTransition(() => router.refresh());
    },
    [lang, router],
  );

  // Text length changes with the language: let Lenis and ScrollTrigger re-measure the page.
  useEffect(() => {
    window.dispatchEvent(new Event('resize'));
  }, [lang]);

  const value = useMemo(() => ({ lang, t: makeT(lang), setLang, pending }), [lang, setLang, pending]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useI18n must be used inside <LanguageProvider>.');
  return value;
}
