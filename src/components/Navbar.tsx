import { addTransitionType, startTransition, useEffect, useState, type MouseEvent } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/Button';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Wordmark } from '@/components/Wordmark';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { getRouteKeyFromPath, NAV_ITEMS, normalizePath } from '@/utils/routes';
import type { RouteKey } from '@/types/navigation';

const ROUTE_ORDER: Record<RouteKey, number> = {
  home: 0,
  howItWorks: 1,
  about: 2,
  faq: 3,
  contact: 4,
  privacy: 5,
};

export function Navbar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isTransitioning, toRoute } = useLocalizedNavigation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<RouteKey | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const normalizedPath = normalizePath(pathname);
  const currentKey = getRouteKeyFromPath(pathname);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetKey: RouteKey,
    targetPath: string,
  ) => {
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
    if (normalizedPath === normalizePath(targetPath)) return;

    event.preventDefault();
    const isBack =
      currentKey !== null && ROUTE_ORDER[targetKey] < ROUTE_ORDER[currentKey];

    startTransition(() => {
      addTransitionType(isBack ? 'nav-back' : 'nav-forward');
      navigate(targetPath);
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-2.5 sm:px-6 sm:pt-3">
      <div
        className={`relative mx-auto w-full max-w-[var(--container-max-width)] overflow-hidden transition-all duration-300 ease-[var(--ease-editorial)] ${
          scrolled
            ? 'rounded-[16px] border border-[var(--color-white)]/65 bg-[var(--color-white)]/66 shadow-[0_14px_40px_rgba(23,59,50,0.11)] backdrop-blur-xl backdrop-saturate-150'
            : 'rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/92 shadow-[0_2px_10px_rgba(23,59,50,0.03)] backdrop-blur-md'
        }`}
      >
        <div className="flex h-[68px] items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-6">
          <div className="shrink-0">
            <Wordmark />
          </div>

          {/* ReactBits-inspired PillNav with gliding active & hover pills */}
          <nav
            aria-label={t('accessibility.primaryNavigation')}
            onMouseLeave={() => setHoveredKey(null)}
            className={`hidden items-center gap-0.5 rounded-full border border-[var(--color-border-subtle)]/80 p-1 transition-all duration-200 lg:flex xl:gap-1 ${
              scrolled ? 'bg-[var(--color-white)]/55' : 'bg-[var(--color-white)]/75'
            } ${isTransitioning ? 'opacity-30' : 'opacity-100'}`}
          >
            {NAV_ITEMS.map((item) => {
              const targetPath = toRoute(item.key);
              const isActive = normalizedPath === normalizePath(targetPath);
              const isHovered = hoveredKey === item.key;

              return (
                <NavLink
                  key={item.key}
                  to={targetPath}
                  onClick={(event) => handleNavClick(event, item.key, targetPath)}
                  onMouseEnter={() => setHoveredKey(item.key)}
                  onFocus={() => setHoveredKey(item.key)}
                  onBlur={() => setHoveredKey(null)}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-200 xl:px-3.5 xl:text-sm ${
                    isActive
                      ? 'text-[var(--color-warm-ivory)]'
                      : 'text-[var(--color-charcoal-muted)] hover:text-[var(--color-deep-forest)]'
                  }`}
                >
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="huurbaken-nav-hover"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[var(--color-warm-ivory)]"
                      aria-hidden="true"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="huurbaken-nav-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--color-deep-forest)] shadow-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{t(item.labelKey)}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3.5">
            <LanguageSwitcher />
            <ButtonLink
              to={toRoute('contact')}
              variant="primary"
              size="md"
              className="group whitespace-nowrap rounded-[10px] px-4 xl:px-5"
            >
              <span>{t('nav.cta')}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-white)] text-[var(--color-deep-forest)] transition-colors hover:border-[var(--color-border-strong)] cursor-pointer"
            >
              <span className="sr-only">
                {mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              </span>
              <div className="flex h-4 w-5 flex-col items-center justify-center gap-1.5">
                <motion.span
                  animate={mobileMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-[1.75px] w-5 origin-center rounded-full bg-current"
                />
                <motion.span
                  animate={mobileMenuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-[1.75px] w-5 origin-center rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </div>

        {/* Hairline Muted Gold Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[var(--color-muted-gold)] via-[var(--color-deep-forest)] to-[var(--color-muted-gold)] opacity-80"
        />
      </div>

      {/* Floating Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2.5 max-w-[var(--container-max-width)] overflow-hidden rounded-[16px] border border-[var(--color-border-strong)]/25 bg-[var(--color-white)]/98 p-4 shadow-[0_24px_60px_rgba(23,59,50,0.14)] backdrop-blur-md lg:hidden"
          >
            <motion.nav
              aria-label={t('accessibility.primaryNavigation')}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.04 } },
              }}
              className="flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const targetPath = toRoute(item.key);
                const isActive = normalizedPath === normalizePath(targetPath);

                return (
                  <motion.div
                    key={item.key}
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                  >
                    <NavLink
                      to={targetPath}
                      onClick={(event) => {
                        setMobileMenuOpen(false);
                        handleNavClick(event, item.key, targetPath);
                      }}
                      className={`flex items-center justify-between rounded-[10px] px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)]'
                          : 'text-[var(--color-text-primary)] hover:bg-[var(--color-warm-ivory)]'
                      }`}
                    >
                      <span>{t(item.labelKey)}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-muted-gold)]"
                        />
                      )}
                    </NavLink>
                  </motion.div>
                );
              })}

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 6 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="mt-3 border-t border-[var(--color-border-subtle)] pt-3"
              >
                <ButtonLink
                  to={toRoute('contact')}
                  onClick={() => setMobileMenuOpen(false)}
                  variant="primary"
                  size="lg"
                  className="w-full rounded-[10px]"
                >
                  <span>{t('nav.cta')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
