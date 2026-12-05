import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { Wordmark } from '@/components/Wordmark';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { NAV_ITEMS } from '@/utils/routes';

export function MainLayout() {
  useSmoothScroll();
  const { t } = useTranslation();
  const { isTransitioning, toRoute } = useLocalizedNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-deep-forest)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--color-warm-ivory)]"
      >
        {t('accessibility.skipToContent')}
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 backdrop-blur-md ${
          scrolled
            ? 'border-[var(--color-border-strong)]/60 bg-[var(--color-warm-ivory)]/95 shadow-[0_1px_0_rgba(23,59,50,0.04)]'
            : 'border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/92'
        }`}
      >
        <Container className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Wordmark />

          <motion.nav
            animate={{
              opacity: isTransitioning ? 0 : 1,
            }}
            transition={{
              duration: isTransitioning ? 0.16 : 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            aria-label={t('accessibility.primaryNavigation')}
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.key}
                to={toRoute(item.key)}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--color-deep-forest)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[var(--color-muted-gold)]'
                      : 'text-[var(--color-charcoal-muted)] hover:text-[var(--color-deep-forest)]'
                  }`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </motion.nav>

          <div className="hidden items-center gap-4 lg:flex">
            <LanguageSwitcher />
            <motion.div
              animate={{ opacity: isTransitioning ? 0 : 1 }}
              transition={{ duration: isTransitioning ? 0.16 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <ButtonLink to={toRoute('contact')} variant="primary" size="md">
                {t('nav.cta')}
              </ButtonLink>
            </motion.div>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] text-[var(--color-deep-forest)] transition-colors hover:border-[var(--color-border-strong)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)] lg:hidden"
            >
              <Container className="flex flex-col gap-1 py-5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.key}
                    to={toRoute(item.key)}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `border-b border-[var(--color-border-subtle)]/60 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'text-[var(--color-deep-forest)]'
                          : 'text-[var(--color-charcoal-muted)]'
                      }`
                    }
                  >
                    {t(item.labelKey)}
                  </NavLink>
                ))}
                <ButtonLink
                  to={toRoute('contact')}
                  onClick={closeMenu}
                  variant="primary"
                  size="lg"
                  className="mt-4 w-full"
                >
                  {t('nav.cta')}
                </ButtonLink>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1">
        <motion.div
          animate={{
            opacity: isTransitioning ? 0 : 1,
            y: isTransitioning ? 6 : 0,
            filter: isTransitioning ? 'blur(2px)' : 'blur(0px)',
          }}
          transition={{
            duration: isTransitioning ? 0.18 : 0.38,
            ease: isTransitioning ? [0.4, 0, 1, 1] : [0.16, 1, 0.3, 1],
          }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)]">
        <Container className="py-14 sm:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Wordmark tone="light" />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--color-warm-ivory)]/75">
                {t('footer.tagline')}
              </p>
            </div>

            <nav
              aria-label={t('accessibility.footerNavigation')}
              className="md:col-span-3"
            >
              <h2 className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted-gold)]">
                {t('footer.navigationHeading')}
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.key}>
                    <Link
                      to={toRoute(item.key)}
                      className="text-[var(--color-warm-ivory)]/80 transition-colors hover:text-[var(--color-warm-ivory)]"
                    >
                      {t(item.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-4">
              <h2 className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted-gold)]">
                {t('footer.legalHeading')}
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    to={toRoute('privacy')}
                    className="text-[var(--color-warm-ivory)]/80 transition-colors hover:text-[var(--color-warm-ivory)]"
                  >
                    {t('nav.privacy')}
                  </Link>
                </li>
              </ul>
              <div className="mt-6">
                <LanguageSwitcher />
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-[var(--color-warm-ivory)]/15 pt-6 text-xs text-[var(--color-warm-ivory)]/60">
            {t('footer.copyright')}
          </div>
        </Container>
      </footer>
    </div>
  );
}
