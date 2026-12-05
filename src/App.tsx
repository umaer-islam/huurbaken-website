import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { SiteIntro } from '@/components/SiteIntro';
import { LanguageTransitionProvider } from '@/hooks/LanguageTransitionContext';
import { MainLayout } from '@/layouts/MainLayout';
import { ROUTES } from '@/utils/routes';

const HomePage = lazy(() => import('@/pages/HomePage'));
const HowItWorksPage = lazy(() => import('@/pages/HowItWorksPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const FaqPage = lazy(() => import('@/pages/FaqPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteIntro />
      <BrowserRouter>
        <LanguageTransitionProvider>
          <Suspense
            fallback={
              <div className="min-h-screen bg-[var(--color-bg-primary)]" aria-busy="true" />
            }
          >
            <Routes>
              <Route element={<MainLayout />}>
                {/* English Routes */}
                <Route path={ROUTES.home.paths.en} element={<HomePage />} />
                <Route path={ROUTES.howItWorks.paths.en} element={<HowItWorksPage />} />
                <Route path={ROUTES.about.paths.en} element={<AboutPage />} />
                <Route path={ROUTES.faq.paths.en} element={<FaqPage />} />
                <Route path={ROUTES.contact.paths.en} element={<ContactPage />} />
                <Route path={ROUTES.privacy.paths.en} element={<PrivacyPage />} />

                {/* Dutch Routes */}
                <Route path={ROUTES.home.paths.nl} element={<HomePage />} />
                <Route path={ROUTES.howItWorks.paths.nl} element={<HowItWorksPage />} />
                <Route path={ROUTES.about.paths.nl} element={<AboutPage />} />
                <Route path={ROUTES.faq.paths.nl} element={<FaqPage />} />
                <Route path={ROUTES.contact.paths.nl} element={<ContactPage />} />
                <Route path={ROUTES.privacy.paths.nl} element={<PrivacyPage />} />

                {/* Fallback */}
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </LanguageTransitionProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
