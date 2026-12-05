import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { SupportedLanguage } from '@/types/navigation';
import { getLanguageFromPath, switchLanguagePath } from '@/utils/routes';

const LANGUAGE_STORAGE_KEY = 'huurbaken_lang';
const FADE_OUT_MS = 160;

interface LanguageTransitionContextValue {
  isTransitioning: boolean;
  pendingLanguage: SupportedLanguage | null;
  transitionLanguage: (targetLang: SupportedLanguage) => void;
}

const LanguageTransitionContext = createContext<LanguageTransitionContextValue | null>(null);

export function LanguageTransitionProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingLanguage, setPendingLanguage] = useState<SupportedLanguage | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const transitionLanguage = useCallback(
    (targetLang: SupportedLanguage) => {
      const currentLang = getLanguageFromPath(pathname);
      if (targetLang === currentLang && !pendingLanguage) return;

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }

      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, targetLang);
      } catch {
        // Ignore storage errors in restricted browsing modes
      }

      const nextPath = switchLanguagePath(pathname, targetLang);
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (prefersReducedMotion) {
        void i18n.changeLanguage(targetLang);
        navigate(nextPath);
        return;
      }

      setPendingLanguage(targetLang);
      setIsTransitioning(true);

      timeoutRef.current = window.setTimeout(() => {
        void i18n.changeLanguage(targetLang);
        navigate(nextPath);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(false);
            setPendingLanguage(null);
          });
        });
      }, FADE_OUT_MS);
    },
    [pathname, pendingLanguage, i18n, navigate],
  );

  return (
    <LanguageTransitionContext.Provider
      value={{ isTransitioning, pendingLanguage, transitionLanguage }}
    >
      {children}
    </LanguageTransitionContext.Provider>
  );
}

export function useLanguageTransition() {
  return useContext(LanguageTransitionContext);
}
