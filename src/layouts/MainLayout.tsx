import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageTransition } from '@/components/animate-ui/components/page-transition';
import { FooterLogoSvg } from '@/components/BrandLogos';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Navbar } from '@/components/Navbar';
import { GradualBlur } from '@/components/ui/GradualBlur';
import MeadowRiseFooter, { type MeadowPaletteOverrides } from '@/components/ui/meadow-rise-footer';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { getRouteKeyFromPath } from '@/utils/routes';

const HUURBAKEN_MEADOW_PALETTE: MeadowPaletteOverrides = {
  sky: ['#f4f0e7', '#eee9dd'],
  haze: '#e8e2d5',
  glow: '#fffaf0',
  hills: [
    ['#d4dad2', '#bcc6bc'],
    ['#aab9ae', '#899c8f'],
    ['#758d7f', '#577063'],
    ['#4a6659', '#314d40'],
    ['#2b4c40', '#1d3b31'],
    ['#1d4237', '#173b32'],
  ],
  ground: '#173b32',
  ink: '#173b32',
  sub: '#263830',
  pill: '#f4f0e7',
  pillInk: '#173b32',
  text: '#f4f0e7',
  muted: '#c7c2b6',
  line: 'rgba(244, 240, 231, 0.16)',
};

export function MainLayout() {
  useSmoothScroll();
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { isTransitioning, toRoute } = useLocalizedNavigation();
  const pageKey = getRouteKeyFromPath(pathname) ?? pathname;

  const footerColumns = [
    {
      title: t('footer.navigationHeading'),
      links: [
        { label: t('nav.home'), href: toRoute('home') },
        { label: t('nav.howItWorks'), href: toRoute('howItWorks') },
        { label: t('nav.about'), href: toRoute('about') },
        { label: t('nav.faq'), href: toRoute('faq') },
      ],
    },
    {
      title: t('footer.companyHeading'),
      links: [
        { label: t('nav.contact'), href: toRoute('contact') },
        { label: t('nav.privacy'), href: toRoute('privacy') },
      ],
    },
  ];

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
        <PageTransition effect="slide" pageKey={pageKey}>
          <Suspense
            fallback={
              <div className="min-h-[60vh] bg-[var(--color-bg-primary)]" aria-busy="true" />
            }
          >
            <Outlet />
          </Suspense>
        </PageTransition>
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-30 bg-[var(--color-warm-ivory)] transition-opacity duration-200 ease-out will-change-[opacity] ${
            isTransitioning ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </main>

      <MeadowRiseFooter
        name={t('brand.name')}
        brandHref={toRoute('home')}
        logo={<FooterLogoSvg className="h-10 w-auto sm:h-11" />}
        hideBrandName
        heading={t('footer.heading')}
        subheading={t('footer.subheading')}
        cta={{ label: t('footer.ctaLabel'), href: toRoute('contact') }}
        tagline={t('footer.tagline')}
        brandExtra={<LanguageSwitcher />}
        newsletter={false}
        socials={[]}
        columns={footerColumns}
        legal={[{ label: t('nav.privacy'), href: toRoute('privacy') }]}
        copyright={t('footer.copyright')}
        preset="meadow"
        palette={HUURBAKEN_MEADOW_PALETTE}
        seed={7}
        mist={0.45}
        drift={0.85}
        height="860px"
        heroHeight="clamp(380px, 52svh, 540px)"
      />

      {/* React Bits GradualBlur along the bottom viewport edge */}
      <GradualBlur
        target="page"
        position="bottom"
        height="4.25rem"
        strength={1.4}
        steps={5}
        curve="bezier"
        opacity={0.95}
        zIndex={20}
      />
    </div>
  );
}
