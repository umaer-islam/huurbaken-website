import { useId } from 'react';
import { motion } from 'motion/react';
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
  const groupId = useId();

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
            className={`relative px-2.5 py-1 text-xs font-medium tracking-wider transition-colors duration-200 rounded-[6px] cursor-pointer ${
              isActive
                ? 'text-[var(--color-warm-ivory)]'
                : 'text-[var(--color-charcoal-muted)] hover:text-[var(--color-deep-forest)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-pill-${groupId}`}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-[6px] bg-[var(--color-deep-forest)] shadow-xs"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
