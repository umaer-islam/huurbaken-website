import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/Container';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Navbar } from '@/components/Navbar';
import { Wordmark } from '@/components/Wordmark';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { NAV_ITEMS } from '@/utils/routes';

export function MainLayout() {
  useSmoothScroll();
  const { t } = useTranslation();
  const { isTransitioning, toRoute } = useLocalizedNavigation();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-deep-forest)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--color-warm-ivory)]"
      >
        {t('accessibility.skipToContent')}
      </a>

      <Navbar />

      <main id="main-content" className="relative flex-1">
        <Outlet />
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-30 bg-[var(--color-warm-ivory)] transition-opacity duration-200 ease-out will-change-[opacity] ${
            isTransitioning ? 'opacity-100' : 'opacity-0'
          }`}
        />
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
