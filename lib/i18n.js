import ar from '@/data/i18n/ar';

// English is the source language: every visible string is written in English in the code,
// and t() returns its Arabic translation when Arabic is selected (English if none exists).
export const LANG_COOKIE = 'lang';
export const DEFAULT_LANG = 'en';

export const normalizeLang = (value) => (value === 'ar' ? 'ar' : DEFAULT_LANG);
export const dirFor = (lang) => (lang === 'ar' ? 'rtl' : 'ltr');

export function makeT(lang) {
  const dictionary = lang === 'ar' ? ar : null;
  return (text, vars) => {
    const out = (dictionary && dictionary[text]) || text;
    return vars ? out.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? '')) : out;
  };
}
