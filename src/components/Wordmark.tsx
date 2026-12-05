import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';

interface WordmarkProps {
  tone?: 'dark' | 'light';
}

export function Wordmark({ tone = 'dark' }: WordmarkProps) {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  const textColor =
    tone === 'light' ? 'text-[var(--color-warm-ivory)]' : 'text-[var(--color-deep-forest)]';

  return (
    <Link
      to={toRoute('home')}
      className={`inline-flex items-center font-[family-name:var(--font-serif)] text-xl sm:text-2xl tracking-[0.14em] uppercase transition-opacity hover:opacity-85 ${textColor}`}
    >
      {t('brand.name')}
    </Link>
  );
}
