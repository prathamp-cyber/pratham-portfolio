import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LenisProvider, useLenis } from './context/LenisContext';
import { ContactModalProvider } from './context/ContactModalContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { ShowcaseSection } from './sections/ShowcaseSection';
import { CareerSection } from './sections/CareerSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProcessSection } from './sections/ProcessSection';
import { CaseStudiesSection } from './sections/CaseStudiesSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { CTASection } from './sections/CTASection';
import { Footer } from './components/Footer';
import { AboutPage } from './pages/AboutPage';
import { CaseStudiesListPage } from './pages/CaseStudiesListPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { StoriesPage } from './pages/StoriesPage';
import { ComingSoonPage } from './pages/ComingSoonPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { siteConfig } from './data/siteConfig';


const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
};

const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = siteConfig.seo.title;
  }, []);

  return (
    <main className="bg-[#000000] text-white">
      <Hero />
      {/* 1. THE SHOWCASE */}
      <ShowcaseSection />
      {/* 2. CAREER SO FAR */}
      <CareerSection />
      {/* 3. SKILLS */}
      <SkillsSection />
      {/* 4. PROCESS + TOOLKIT */}
      <ProcessSection />
      {/* 5. TABS + CASE STUDIES LIST */}
      <CaseStudiesSection />
      {/* 6. TESTIMONIALS */}
      <TestimonialsSection />
      {/* 7. FOOTER CTA */}
      <CTASection />
      <Footer />
    </main>
  );
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const { caseStudies: hasCaseStudies, articles: hasArticles } = siteConfig.features;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full min-h-screen"
      >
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
            element={<Navigate to="/casestudies" replace />}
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
      </motion.div>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <LenisProvider>
      <ContactModalProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="relative min-h-screen bg-[#000000] text-white font-sans antialiased overflow-x-hidden selection:bg-amber-500/30 selection:text-white">
            <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
            <AnimatedRoutes />
          </div>
        </BrowserRouter>
      </ContactModalProvider>
    </LenisProvider>
  );
};

export default App;
