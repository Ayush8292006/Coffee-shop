import { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import WelcomeScreen from './components/WelcomeScreen';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import StoriesPage from './pages/StoriesPage';
import StoryDetailPage from './pages/StoryDetailPage';
import FranchisePage from './pages/FranchisePage';
import ContactPage from './pages/ContactPage';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }
    }

    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const isFirstRenderRef = useRef(true);
  const isFirstLoad = isFirstRenderRef.current;

  useEffect(() => {
    isFirstRenderRef.current = false;
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/menu"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <MenuPage />
            </PageTransition>
          }
        />
        <Route
          path="/stories"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <StoriesPage />
            </PageTransition>
          }
        />
        <Route
          path="/stories/:slug"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <StoryDetailPage />
            </PageTransition>
          }
        />
        <Route
          path="/franchise"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <FranchisePage />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition isFirstLoad={isFirstLoad}>
              <HomePage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const prefersReduced = useReducedMotion();
  useLenis(prefersReduced);

  return (
    <BrowserRouter>
      <div className="film-grain" aria-hidden="true" />
      <WelcomeScreen />
      <CustomCursor />
      <ScrollToTopOnRoute />
      <Header />
      <div className="min-h-screen">
        <AnimatedRoutes />
      </div>
      <Footer />
    </BrowserRouter>
  );
}
