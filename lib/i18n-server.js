import { cookies } from 'next/headers';
import { LANG_COOKIE, makeT, normalizeLang } from './i18n';

// Server components read the visitor's language from the cookie set by the language switcher.
export const getLang = () => normalizeLang(cookies().get(LANG_COOKIE)?.value);

export const getT = () => makeT(getLang());
