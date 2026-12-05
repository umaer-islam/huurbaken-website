import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import brandLogoImg from '@/assets/images/brand-logo.jpg';
import brandFaviconImg from '@/assets/images/brand-favicon.png';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';

interface WordmarkProps {
  tone?: 'dark' | 'light';
}

export function Wordmark({ tone = 'dark' }: WordmarkProps) {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  if (tone === 'light') {
    return (
      <Link
        to={toRoute('home')}
        className="inline-flex items-center gap-3 font-[family-name:var(--font-serif)] text-xl sm:text-2xl tracking-[0.14em] uppercase text-[var(--color-warm-ivory)] transition-opacity hover:opacity-85"
      >
        <img
          src={brandFaviconImg}
          alt=""
          aria-hidden="true"
          className="h-9 w-9 shrink-0 rounded-full"
        />
        <span>{t('brand.name')}</span>
      </Link>
    );
  }

  return (
    <Link
      to={toRoute('home')}
      aria-label={t('brand.name')}
      className="inline-flex items-center transition-opacity hover:opacity-85"
    >
      <img
        src={brandLogoImg}
        alt={t('brand.name')}
        className="h-9 w-auto object-contain mix-blend-multiply sm:h-11"
      />
    </Link>
  );
}
