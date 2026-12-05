import type { NavItem, RouteDefinition, RouteKey, SupportedLanguage } from '@/types/navigation';

export const ROUTES: Record<RouteKey, RouteDefinition> = {
  home: {
    key: 'home',
    paths: {
      en: '/',
      nl: '/nl',
    },
  },
  howItWorks: {
    key: 'howItWorks',
    paths: {
      en: '/how-it-works',
      nl: '/nl/hoe-het-werkt',
    },
  },
  about: {
    key: 'about',
    paths: {
      en: '/about',
      nl: '/nl/over-ons',
    },
  },
  faq: {
    key: 'faq',
    paths: {
      en: '/faq',
      nl: '/nl/veelgestelde-vragen',
    },
  },
  contact: {
    key: 'contact',
    paths: {
      en: '/contact',
      nl: '/nl/contact',
    },
  },
  privacy: {
    key: 'privacy',
    paths: {
      en: '/privacy',
      nl: '/nl/privacy',
    },
  },
};

export const NAV_ITEMS: readonly NavItem[] = [
  { key: 'home', labelKey: 'nav.home' },
  { key: 'howItWorks', labelKey: 'nav.howItWorks' },
  { key: 'about', labelKey: 'nav.about' },
  { key: 'faq', labelKey: 'nav.faq' },
  { key: 'contact', labelKey: 'nav.contact' },
] as const;

export function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname || '/';
}

export function getLanguageFromPath(pathname: string): SupportedLanguage {
  const normalized = normalizePath(pathname);
  return normalized === '/nl' || normalized.startsWith('/nl/') ? 'nl' : 'en';
}

export function getLocalizedPath(key: RouteKey, lang: SupportedLanguage): string {
  return ROUTES[key].paths[lang];
}

export function getRouteKeyFromPath(pathname: string): RouteKey | null {
  const normalized = normalizePath(pathname);
  for (const route of Object.values(ROUTES)) {
    if (route.paths.en === normalized || route.paths.nl === normalized) {
      return route.key;
    }
  }
  return null;
}

export function switchLanguagePath(pathname: string, targetLang: SupportedLanguage): string {
  const routeKey = getRouteKeyFromPath(pathname);
  if (routeKey) {
    return getLocalizedPath(routeKey, targetLang);
  }
  return getLocalizedPath('home', targetLang);
}
