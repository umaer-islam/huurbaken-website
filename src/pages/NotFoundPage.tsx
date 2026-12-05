import { addTransitionType, startTransition, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { Heading, Text } from '@/components/Typography';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import type { RouteKey } from '@/types/navigation';

const HELPFUL_ROUTES: readonly { key: RouteKey; labelKey: string; descKey: string }[] = [
  { key: 'howItWorks', labelKey: 'nav.howItWorks', descKey: 'pages.notFound.links.howItWorks' },
  { key: 'about', labelKey: 'nav.about', descKey: 'pages.notFound.links.about' },
  { key: 'faq', labelKey: 'nav.faq', descKey: 'pages.notFound.links.faq' },
  { key: 'contact', labelKey: 'nav.contact', descKey: 'pages.notFound.links.contact' },
] as const;

export function NotFoundPage() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { toRoute } = useLocalizedNavigation();
  const homePath = toRoute('home');

  const handleBackHome = (event: MouseEvent<HTMLAnchorElement>) => {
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
    event.preventDefault();
    startTransition(() => {
      addTransitionType('nav-back');
      navigate(homePath);
    });
  };

  return (
    <>
      <PageMeta
        title={t('meta.notFound.title')}
        description={t('meta.notFound.description')}
        noIndex
      />

      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
        {/* Subtle architectural grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(23, 59, 50, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 59, 50, 0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 75% 70% at 50% 35%, black 20%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 70% at 50% 35%, black 20%, transparent 100%)',
          }}
        />

        <Container className="relative z-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)]/35 bg-[var(--color-white)]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-deep-forest)] shadow-[0_2px_10px_rgba(23,59,50,0.04)]">
              <Compass className="h-3.5 w-3.5 text-[var(--color-muted-gold-dark)]" aria-hidden="true" />
              <span>{t('pages.notFound.eyebrow')}</span>
            </div>

            {/* Architectural 4-[Emblem]-4 Monogram */}
            <motion.div
              initial={{ opacity: 0.9, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex items-center justify-center gap-3 sm:gap-5"
              aria-hidden="true"
            >
              <span className="select-none font-[family-name:var(--font-serif)] text-[clamp(4.5rem,12vw,8rem)] leading-none tracking-[-0.04em] text-[var(--color-deep-forest)]/20">
                4
              </span>
              <div className="flex h-20 w-24 items-center justify-center rounded-2xl border border-[var(--color-border-strong)]/30 bg-[var(--color-white)] p-3.5 shadow-[0_18px_40px_rgba(23,59,50,0.09)] sm:h-28 sm:w-32 sm:p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 500 281.65"
                  className="h-10 w-auto sm:h-14"
                >
                  <path
                    fill="var(--color-muted-gold)"
                    d="M7.24,277.1c58.85-21.77,119.18-32.93,180.72-37.73,104.1-8.13,205.95,2.85,304.8,37.46-161.59-29.73-323.15-30.06-485.53.27Z"
                  />
                  <path
                    fill="var(--color-deep-forest)"
                    d="M212.04,93.73c-9.66,6.12-18.27,11.53-26.83,17.01-27.22,17.41-54.38,34.89-81.67,52.19-3.5,2.22-5.02,4.58-4.97,8.88.24,21.34.03,42.68.18,64.02.03,3.73-.93,5.49-4.87,6.07-9.13,1.33-18.2,3.11-27.8,4.8-.2-1.56-.51-2.86-.51-4.16-.03-30.47-.09-60.93.11-91.39.01-1.99,1.56-4.74,3.24-5.83,56.37-36.38,112.84-72.61,169.3-108.84,1.68-1.08,3.41-2.06,5.94-3.58.16,2.56.38,4.44.38,6.32.02,31.08.09,62.17-.09,93.25-.03,4.3,1.08,6.98,4.8,9.46,17.64,11.72,35.02,23.83,52.59,35.64,2.75,1.85,3.91,3.85,3.87,7.17-.16,13.61-.16,27.22-.04,40.82.03,3.62-1.19,4.85-4.87,4.63-9.87-.59-19.75-.93-29.64-1.21-3.76-.11-5.46-1.36-5.32-5.5.27-8.34-.1-16.7.08-25.05.07-3.31-1.05-5.35-3.78-7.24-15.4-10.62-30.61-21.51-46.03-32.09-3.08-2.11-4.11-4.46-4.08-8.04.12-16.7.04-33.4.02-50.1,0-1.99,0-3.98,0-7.22Z"
                  />
                  <path
                    fill="var(--color-muted-gold)"
                    d="M267.05,3.84c11.2,7.5,21.61,14.42,31.96,21.42,15.1,10.22,30.12,20.59,45.29,30.71,2.92,1.95,4.03,4.09,4.02,7.58-.07,54.42-.02,108.83-.01,163.25,0,6.16-.07,6.25-6.23,5.85-5.7-.37-11.38-1.09-17.08-1.36-3.29-.16-3.9-1.55-3.88-4.66.11-16.84-.12-33.69-.08-50.54,0-2.99-1.08-4.72-3.53-6.37-15.76-10.63-31.38-21.46-47.13-32.11-2.54-1.72-3.79-3.58-3.78-6.77.07-40.81.02-81.62.02-122.44,0-1.19.22-2.37.44-4.56Z"
                  />
                  <path
                    fill="var(--color-deep-forest)"
                    d="M365.92,235.43V91.57c1.92,1.08,3.38,1.74,4.68,2.64,19.33,13.33,38.67,26.64,57.89,40.12,1.37.96,2.66,3.16,2.67,4.79.16,34.46.13,68.92.12,103.37,0,1.04-.26,2.09-.43,3.39-21.63-3.49-43.04-6.93-64.92-10.46Z"
                  />
                </svg>
              </div>
              <span className="select-none font-[family-name:var(--font-serif)] text-[clamp(4.5rem,12vw,8rem)] leading-none tracking-[-0.04em] text-[var(--color-deep-forest)]/20">
                4
              </span>
            </motion.div>

            <Heading as="h1" size="page" className="mt-6 text-[var(--color-deep-forest)]">
              {t('pages.notFound.title')}
            </Heading>

            <Text variant="lead" className="mt-4 max-w-xl">
              {t('pages.notFound.description')}
            </Text>

            {/* Requested Path Pill */}
            <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)]/80 px-3.5 py-1.5 text-xs text-[var(--color-charcoal-muted)]">
              <span className="font-medium">{t('pages.notFound.requestedPathLabel')}:</span>
              <code className="truncate font-mono text-[var(--color-deep-forest)]">
                {pathname}
              </code>
            </div>

            {/* Primary & Secondary Recovery Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <ButtonLink
                to={homePath}
                onClick={handleBackHome}
                variant="primary"
                size="lg"
                className="rounded-full px-7"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t('pages.notFound.backHome')}</span>
              </ButtonLink>
              <ButtonLink
                to={toRoute('contact')}
                variant="secondary"
                size="lg"
                className="rounded-full bg-[var(--color-white)]/90 px-7"
              >
                <span>{t('pages.notFound.contactCta')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* Helpful Destinations Directory */}
          <div className="mx-auto mt-16 max-w-4xl border-t border-[var(--color-border-subtle)] pt-10">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted-gold-dark)]">
              {t('pages.notFound.helpfulHeading')}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {HELPFUL_ROUTES.map((item) => (
                <Link
                  key={item.key}
                  to={toRoute(item.key)}
                  className="group flex items-start justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-white)]/90 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-deep-forest)]/40 hover:shadow-[0_12px_30px_rgba(23,59,50,0.07)]"
                >
                  <div>
                    <h2 className="font-[family-name:var(--font-serif)] text-lg text-[var(--color-deep-forest)]">
                      {t(item.labelKey)}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                      {t(item.descKey)}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-muted-gold-dark)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-deep-forest)]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
export default NotFoundPage;
