'use client';

import { useI18n } from './LanguageProvider';

const OPTIONS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ar', label: 'العربية', name: 'العربية' },
];

// `compact` shows a single toggle to the other language (for the narrow phone header).
export default function LanguageSwitcher({ compact = false, className = '' }) {
  const { lang, setLang, pending, t } = useI18n();

  if (compact) {
    const other = lang === 'ar' ? OPTIONS[0] : OPTIONS[1];
    return (
      <button
        type="button"
        lang={other.code}
        onClick={() => setLang(other.code)}
        disabled={pending}
        aria-label={other.name}
        className={`flex h-10 min-w-10 items-center justify-center rounded-full border border-white/20 px-2 font-display text-xs font-semibold text-white transition-colors hover:border-gold hover:text-gold-light disabled:opacity-60 ${className}`}
      >
        {other.code === 'ar' ? 'ع' : other.label}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={t('Language')}
      className={`inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 ${className}`}
    >
      {OPTIONS.map((option) => {
        const selected = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            onClick={() => setLang(option.code)}
            disabled={pending}
            aria-pressed={selected}
            aria-label={option.name}
            className={`rounded-full px-2.5 py-1.5 font-display text-xs font-semibold transition-colors disabled:cursor-wait ${
              selected ? 'bg-gold-sheen text-navy' : 'text-white/80 hover:text-gold-light'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
