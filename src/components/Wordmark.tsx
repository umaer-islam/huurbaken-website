import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FooterLogoSvg, NavLogoSvg } from '@/components/BrandLogos';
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
        aria-label={t('brand.name')}
        className="inline-flex items-center transition-opacity hover:opacity-85"
      >
        <FooterLogoSvg className="h-11 w-auto sm:h-12" />
      </Link>
    );
  }

  return (
    <Link
      to={toRoute('home')}
      aria-label={t('brand.name')}
      className="inline-flex items-center transition-opacity hover:opacity-85"
    >
      <NavLogoSvg className="h-8 w-auto sm:h-9" />
    </Link>
  );
}
