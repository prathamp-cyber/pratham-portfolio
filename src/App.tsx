import React, { Suspense, lazy, useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MotionPrefsProvider, useMotionPrefs } from './context/MotionPrefsContext';
import { LenisProvider, useLenis } from './context/LenisContext';
import { ContactModalProvider } from './context/ContactModalContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { PageSkeleton } from './components/PageSkeleton';
import { Hero } from './sections/Hero';
import { ShowcaseSection } from './sections/ShowcaseSection';
import { SpotlightStatement } from './components/sections/SpotlightStatement';
import { CareerSection } from './sections/CareerSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProcessSection } from './sections/ProcessSection';
import { CaseStudiesSection } from './sections/CaseStudiesSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { CTASection } from './sections/CTASection';
import { Footer } from './components/Footer';
import { siteConfig } from './data/siteConfig';
import { ease } from './lib/motion';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const CaseStudiesListPage = lazy(() => import('./pages/CaseStudiesListPage'));
const CaseStudyDetailPage = lazy(() => import('./pages/CaseStudyDetailPage'));
const StoriesPage = lazy(() => import('./pages/StoriesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ComingSoonPage = lazy(() => import('./pages/ComingSoonPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) return;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis]);

  return null;
};

const HomePage: React.FC = () => {
  const { hash } = useLocation();
  const lenis = useLenis();
  const { reduce } = useMotionPrefs();

  useEffect(() => {
    document.title = siteConfig.seo.title;
  }, []);

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    if (!id) return;

    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      const offset = id === 'statement' ? 0 : -100;
      if (lenis) {
        lenis.scrollTo(targetEl, { offset, force: true });
      } else {
        const top = targetEl.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [hash, lenis, reduce]);

  return (
    <main className="bg-[#000000] text-white">
      <Hero />
      {/* 1. THE SHOWCASE */}
      <ShowcaseSection />
      {/* 2. SPOTLIGHT STATEMENT */}
      <ErrorBoundary>
        <SpotlightStatement />
      </ErrorBoundary>
      {/* 3. CAREER SO FAR */}
      <CareerSection />
      {/* 4. ACHIEVEMENTS */}
      <AchievementsSection />
      {/* 5. SKILLS */}
      <SkillsSection />
      {/* 6. PROCESS + TOOLKIT */}
      <ProcessSection />
      {/* 7. LIVE PROJECTS LIST */}
      <CaseStudiesSection />
      {/* 8. TESTIMONIALS */}
      <TestimonialsSection />
      {/* 9. FOOTER CTA */}
      <CTASection />
      <Footer />
    </main>
  );
};

const SuspenseBeacon: React.FC<{ onLoadingChange: (loading: boolean) => void }> = ({
  onLoadingChange,
}) => {
  useLayoutEffect(() => {
    onLoadingChange(true);
    return () => {
      onLoadingChange(false);
    };
  }, [onLoadingChange]);

  return <div className="min-h-screen bg-[#000000]" aria-hidden="true" />;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const { reduce } = useMotionPrefs();
  const { caseStudies: hasCaseStudies, articles: hasArticles } = siteConfig.features;
  const [isChunkLoading, setIsChunkLoading] = useState(false);

  return (
    <div className="relative w-full min-h-screen">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.2 : 0.4, ease: ease.out }}
          className="w-full min-h-screen"
        >
          <Suspense fallback={<SuspenseBeacon onLoadingChange={setIsChunkLoading} />}>
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <ErrorBoundary>
                    <HomePage />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/work"
                element={
                  <ErrorBoundary>
                    {hasCaseStudies ? <CaseStudiesListPage /> : <ComingSoonPage />}
                  </ErrorBoundary>
                }
              />
              <Route
                path="/about"
                element={
                  <ErrorBoundary>
                    <AboutPage />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/casestudies"
                element={
                  <ErrorBoundary>
                    {hasCaseStudies ? <CaseStudiesListPage /> : <ComingSoonPage />}
                  </ErrorBoundary>
                }
              />
              <Route
                path="/casestudies/:slug"
                element={
                  <ErrorBoundary>
                    {hasCaseStudies ? <CaseStudyDetailPage /> : <ComingSoonPage />}
                  </ErrorBoundary>
                }
              />
              <Route
                path="/case-studies"
                element={<Navigate to="/work" replace />}
              />
              <Route
                path="/stories"
                element={
                  <ErrorBoundary>
                    <StoriesPage />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/contact"
                element={
                  <ErrorBoundary>
                    <ContactPage />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/articles"
                element={
                  hasArticles ? (
                    <ErrorBoundary>
                      <NotFoundPage />
                    </ErrorBoundary>
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />
              <Route
                path="*"
                element={
                  <ErrorBoundary>
                    <NotFoundPage />
                  </ErrorBoundary>
                }
              />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>

      {/* Route-level skeleton overlay fading out into the loaded page over 0.4s */}
      <AnimatePresence>
        {isChunkLoading && (
          <PageSkeleton key="page-skeleton" className="fixed inset-0 z-40" />
        )}
      </AnimatePresence>
    </div>
  );
};

export const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <MotionPrefsProvider>
      <LenisProvider>
        <ContactModalProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="relative min-h-screen bg-[#000000] text-white font-sans antialiased overflow-x-clip selection:bg-amber-500/30 selection:text-white">
              <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
              <AnimatedRoutes />
            </div>
          </BrowserRouter>
        </ContactModalProvider>
      </LenisProvider>
    </MotionPrefsProvider>
  );
};

export default App;
