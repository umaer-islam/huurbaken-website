import { useTranslation } from 'react-i18next';
import RubberSegment from '@/components/ui/RubberSegment';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import type { SupportedLanguage } from '@/types/navigation';

const LANGUAGE_ITEMS = [
  { value: 'en', label: 'EN' },
  { value: 'nl', label: 'NL' },
] as const;

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { displayLanguage, switchLanguage } = useLocalizedNavigation();

  return (
    <RubberSegment
      items={LANGUAGE_ITEMS}
      value={displayLanguage}
      onChange={(nextValue) => switchLanguage(nextValue as SupportedLanguage)}
      trackColor="#FFFFFF"
      thumbColor="#173B32"
      textColor="#252B27"
      activeTextColor="#F4F0E7"
      size="sm"
      radius={9}
      inset={3}
      equalSlots
      stretch={100}
      squash={3}
      speed={1}
      glide={75}
      draggable
      aria-label={t('nav.languageLabel')}
      className="border border-[var(--color-border-subtle)] shadow-[0_1px_3px_rgba(23,59,50,0.06)]"
    />
  );
}
