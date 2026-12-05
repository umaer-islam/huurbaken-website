import { lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { SiteIntro } from '@/components/SiteIntro';
import { LanguageTransitionProvider } from '@/hooks/LanguageTransitionContext';
import { MainLayout } from '@/layouts/MainLayout';
import AboutPage from '@/pages/AboutPage';
import FaqPage from '@/pages/FaqPage';
import HomePage from '@/pages/HomePage';
import HowItWorksPage from '@/pages/HowItWorksPage';
import NotFoundPage from '@/pages/NotFoundPage';
import PrivacyPage from '@/pages/PrivacyPage';
import { ROUTES } from '@/utils/routes';

const loadContactPage = () => import('@/pages/ContactPage');
const ContactPage = lazy(loadContactPage);

export function App() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadContactPage();
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SiteIntro />
      <BrowserRouter>
        <LanguageTransitionProvider>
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
        </LanguageTransitionProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
