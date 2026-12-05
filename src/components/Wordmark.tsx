import { addTransitionType, startTransition, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FooterLogoSvg, NavLogoSvg } from '@/components/BrandLogos';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { normalizePath } from '@/utils/routes';

interface WordmarkProps {
  tone?: 'dark' | 'light';
}

export function Wordmark({ tone = 'dark' }: WordmarkProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { toRoute } = useLocalizedNavigation();
  const homePath = toRoute('home');

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (normalizePath(pathname) === normalizePath(homePath)) return;

    event.preventDefault();
    startTransition(() => {
      addTransitionType('nav-back');
      navigate(homePath);
    });
  };

  if (tone === 'light') {
    return (
      <Link
        to={homePath}
        onClick={handleClick}
        aria-label={t('brand.name')}
        className="inline-flex items-center transition-opacity hover:opacity-85"
      >
        <FooterLogoSvg className="h-11 w-auto sm:h-12" />
      </Link>
    );
  }

  return (
    <Link
      to={homePath}
      onClick={handleClick}
      aria-label={t('brand.name')}
      className="inline-flex items-center transition-opacity hover:opacity-85"
    >
      <NavLogoSvg className="h-8 w-auto sm:h-9" />
    </Link>
  );
}
