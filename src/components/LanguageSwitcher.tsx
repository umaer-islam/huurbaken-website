import { useTranslation } from 'react-i18next';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import type { SupportedLanguage } from '@/types/navigation';

const LANGUAGES: readonly { code: SupportedLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'nl', label: 'NL' },
] as const;

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { displayLanguage, switchLanguage } = useLocalizedNavigation();
  const isNl = displayLanguage === 'nl';

  return (
    <div
      className="relative inline-grid grid-cols-2 items-center rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-1 shadow-[0_1px_2px_rgba(23,59,50,0.04)]"
      role="group"
      aria-label={t('nav.languageLabel')}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1 top-1 bottom-1 w-[calc(50%-4px)] rounded-[6px] bg-[var(--color-deep-forest)] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isNl ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      {LANGUAGES.map(({ code, label }) => {
        const isActive = displayLanguage === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchLanguage(code)}
            aria-pressed={isActive}
            className={`relative z-10 px-2.5 py-1 text-xs font-medium tracking-wider transition-colors duration-200 rounded-[6px] cursor-pointer ${
              isActive
                ? 'text-[var(--color-warm-ivory)]'
                : 'text-[var(--color-charcoal-muted)] hover:text-[var(--color-deep-forest)]'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
