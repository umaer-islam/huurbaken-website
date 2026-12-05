import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguageTransition } from '@/hooks/LanguageTransitionContext';
import type { RouteKey, SupportedLanguage } from '@/types/navigation';
import {
  getLanguageFromPath,
  getLocalizedPath,
  switchLanguagePath,
} from '@/utils/routes';

const LANGUAGE_STORAGE_KEY = 'huurbaken_lang';

export function useLocalizedNavigation() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const transition = useLanguageTransition();

  const currentLanguage = getLanguageFromPath(pathname);
  const displayLanguage = transition?.pendingLanguage ?? currentLanguage;

  useEffect(() => {
    if (!transition?.isTransitioning && i18n.language !== currentLanguage) {
      void i18n.changeLanguage(currentLanguage);
    }
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage, i18n, transition?.isTransitioning]);

  const toRoute = (key: RouteKey) => getLocalizedPath(key, currentLanguage);

  const switchLanguage = (targetLang: SupportedLanguage) => {
    if (transition) {
      transition.transitionLanguage(targetLang);
      return;
    }

    if (targetLang === currentLanguage) return;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, targetLang);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    const nextPath = switchLanguagePath(pathname, targetLang);
    void i18n.changeLanguage(targetLang);
    navigate(nextPath);
  };

  return {
    currentLanguage,
    displayLanguage,
    isTransitioning: transition?.isTransitioning ?? false,
    toRoute,
    switchLanguage,
  };
}
