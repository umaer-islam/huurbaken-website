import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Container } from '@/components/Container';
import { Wordmark } from '@/components/Wordmark';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { NAV_ITEMS } from '@/utils/routes';

export function MainLayout() {
  useSmoothScroll();
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-deep-forest)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--color-warm-ivory)]"
      >
        {t('accessibility.skipToContent')}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/95 backdrop-blur-sm">
        <Container className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Wordmark />

          <nav
            aria-label={t('accessibility.primaryNavigation')}
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.key}
                to={toRoute(item.key)}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--color-deep-forest)] underline decoration-[var(--color-muted-gold)] decoration-2 underline-offset-8'
                      : 'text-[var(--color-charcoal-muted)] hover:text-[var(--color-deep-forest)]'
                  }`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <LanguageSwitcher />
            <Link
              to={toRoute('contact')}
              className="rounded-[var(--radius-sm)] bg-[var(--color-deep-forest)] px-4 py-2.5 text-sm font-medium text-[var(--color-warm-ivory)] transition-colors hover:bg-[var(--color-deep-forest-hover)]"
            >
              {t('nav.cta')}
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] text-[var(--color-deep-forest)] cursor-pointer"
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
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)] lg:hidden"
            >
              <Container className="flex flex-col gap-3 py-5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.key}
                    to={toRoute(item.key)}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `py-2 text-base font-medium ${
                        isActive
                          ? 'text-[var(--color-deep-forest)]'
                          : 'text-[var(--color-charcoal-muted)]'
                      }`
                    }
                  >
                    {t(item.labelKey)}
                  </NavLink>
                ))}
                <Link
                  to={toRoute('contact')}
                  onClick={closeMenu}
                  className="mt-2 inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-deep-forest)] px-4 py-3 text-sm font-medium text-[var(--color-warm-ivory)]"
                >
                  {t('nav.cta')}
                </Link>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)]">
        <Container className="py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <Wordmark tone="light" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-warm-ivory)]/75">
                {t('footer.tagline')}
              </p>
            </div>

            <nav aria-label={t('accessibility.footerNavigation')}>
              <h2 className="font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-gold)]">
                {t('footer.navigationHeading')}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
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

            <div>
              <h2 className="font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-gold)]">
                {t('footer.legalHeading')}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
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

          <div className="mt-12 border-t border-[var(--color-warm-ivory)]/15 pt-6 text-xs text-[var(--color-warm-ivory)]/60">
            {t('footer.copyright')}
          </div>
        </Container>
      </footer>
    </div>
  );
}
