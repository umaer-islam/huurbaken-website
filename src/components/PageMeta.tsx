import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { getLocalizedPath, getRouteKeyFromPath } from '@/utils/routes';

interface PageMetaProps {
  title: string;
  description: string;
  noIndex?: boolean;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function PageMeta({ title, description, noIndex = false }: PageMetaProps) {
  const { pathname } = useLocation();
  const { currentLanguage } = useLocalizedNavigation();

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    const origin = window.location.origin;
    const routeKey = getRouteKeyFromPath(pathname);
    const canonicalPath = routeKey ? getLocalizedPath(routeKey, currentLanguage) : pathname;
    const canonicalUrl = `${origin}${canonicalPath}`;

    upsertLink('canonical', canonicalUrl);

    if (routeKey) {
      const enUrl = `${origin}${getLocalizedPath(routeKey, 'en')}`;
      const nlUrl = `${origin}${getLocalizedPath(routeKey, 'nl')}`;
      upsertLink('alternate', enUrl, 'en');
      upsertLink('alternate', nlUrl, 'nl');
      upsertLink('alternate', enUrl, 'x-default');
    }

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', currentLanguage === 'nl' ? 'nl_NL' : 'en_US');
  }, [title, description, noIndex, pathname, currentLanguage]);

  return null;
}
