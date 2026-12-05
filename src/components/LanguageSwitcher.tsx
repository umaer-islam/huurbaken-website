import { useTranslation } from 'react-i18next';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import type { SupportedLanguage } from '@/types/navigation';

const LANGUAGES: readonly { code: SupportedLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'nl', label: 'NL' },
] as const;

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { currentLanguage, switchLanguage } = useLocalizedNavigation();

  return (
    <div
      className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-1 shadow-[0_1px_2px_rgba(23,59,50,0.04)]"
      role="group"
      aria-label={t('nav.languageLabel')}
    >
      {LANGUAGES.map(({ code, label }) => {
        const isActive = currentLanguage === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchLanguage(code)}
            aria-pressed={isActive}
            className={`px-2.5 py-1 text-xs font-medium tracking-wider transition-all duration-200 rounded-[6px] cursor-pointer ${
              isActive
                ? 'bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)] shadow-xs'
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
