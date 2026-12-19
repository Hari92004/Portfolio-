import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import CartoonLabIntro from './components/CartoonLabIntro';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CertificationsSection from './components/CertificationsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SectionDivider from './components/SectionDivider';
import LegalPage from './components/LegalPage';
import ProjectsPage from './components/ProjectsPage';
import ServicesPage from './components/ServicesPage';
import BlogPage from './components/BlogPage';

function parseProjectPath(path) {
  if (!path.startsWith('/projects')) return { categoryId: 'aiml', projectId: null };
  const parts = path.replace(/^\/projects\/?/, '').split('/').filter(Boolean);
  return {
    categoryId: parts[0] || 'aiml',
    projectId: parts[1] || null,
  };
}

export default function App() {
  const [hasEntered, setHasEntered] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (
        path.startsWith('/legal') ||
        path.startsWith('/privacy') ||
        path.startsWith('/terms') ||
        path.startsWith('/projects') ||
        path.startsWith('/services') ||
        path.startsWith('/blog')
      ) {
        return true;
      }
    }
    return false;
  });

  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/legal') || path.startsWith('/privacy') || path.startsWith('/terms')) return 'legal';
      if (path.startsWith('/projects')) return 'projects';
      if (path.startsWith('/services')) return 'services';
      if (path.startsWith('/blog')) return 'blog';
    }
    return 'home';
  });

  const [projectRoute, setProjectRoute] = useState(() => {
    if (typeof window !== 'undefined') {
      return parseProjectPath(window.location.pathname);
    }
    return { categoryId: 'aiml', projectId: null };
  });

  const [legalTab, setLegalTab] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.includes('privacy')) return 'privacy';
      if (path.includes('agreement')) return 'agreement';
      if (path.includes('refund')) return 'refund';
    }
    return 'terms';
  });

  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(min-width: 768px)').matches;
    }
    return true;
  });
  const [introBlurReveal, setIntroBlurReveal] = useState(false);

  const handleIntroComplete = () => {
    setHasEntered(true);
    setIntroBlurReveal(true);
    setTimeout(() => {
      setIntroBlurReveal(false);
    }, 750);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') === 'dark';
    }
    return false;
  });

  const [transitionMode, setTransitionMode] = useState(null); // 'to-dark' | 'to-light' | null

  // Handle URL changes & custom navigation events
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/legal') || path.startsWith('/privacy') || path.startsWith('/terms')) {
        setCurrentView('legal');
        if (path.includes('privacy')) setLegalTab('privacy');
        else if (path.includes('agreement')) setLegalTab('agreement');
        else if (path.includes('refund')) setLegalTab('refund');
        else setLegalTab('terms');
      } else if (path.startsWith('/projects')) {
        setProjectRoute(parseProjectPath(path));
        setCurrentView('projects');
      } else if (path.startsWith('/services')) {
        setCurrentView('services');
      } else if (path.startsWith('/blog')) {
        setCurrentView('blog');
      } else {
        setCurrentView('home');
      }
    };

    const handleNavigateLegal = (e) => {
      const tab = e.detail || 'terms';
      setLegalTab(tab);
      setCurrentView('legal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNavigateBlog = () => {
      setHasEntered(true);
      setCurrentView('blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('navigate-legal', handleNavigateLegal);
    window.addEventListener('navigate-blog', handleNavigateBlog);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('navigate-legal', handleNavigateLegal);
      window.removeEventListener('navigate-blog', handleNavigateBlog);
    };
  }, []);

  const navigateToLegal = (tab = 'terms') => {
    setHasEntered(true);
    setLegalTab(tab);
    setCurrentView('legal');
    window.history.pushState(null, '', `/legal/${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setCurrentView('home');
    window.history.pushState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProjectCategory = (categoryId) => {
    setHasEntered(true);
    setProjectRoute({ categoryId, projectId: null });
    setCurrentView('projects');
    window.history.pushState(null, '', `/projects/${categoryId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProjectDetail = (categoryId, projectId) => {
    setHasEntered(true);
    setProjectRoute({ categoryId, projectId });
    setCurrentView('projects');
    window.history.pushState(null, '', `/projects/${categoryId}/${projectId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToServices = () => {
    setHasEntered(true);
    setCurrentView('services');
    window.history.pushState(null, '', '/services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBlog = () => {
    setHasEntered(true);
    setCurrentView('blog');
    window.history.pushState(null, '', '/blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      window.history.pushState(null, '', `/#${sectionId}`);
      setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', '#home');
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', `#${sectionId}`);
      }
    }
  };

  // Sync initial theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, []);

  const handleToggleTheme = () => {
    if (transitionMode) return;

    const willBeDark = !isDarkMode;
    const direction = willBeDark ? 'to-dark' : 'to-light';
    const transitionClass = willBeDark ? 'transitioning-to-dark' : 'transitioning-to-light';

    // Native View Transition API for pixel-accurate progressive wipe
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      document.documentElement.classList.add(transitionClass);
      setTransitionMode(direction);

      const transition = document.startViewTransition(() => {
        setIsDarkMode(willBeDark);
        if (willBeDark) {
          document.documentElement.classList.add('dark-mode');
          localStorage.setItem('portfolio-theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark-mode');
          localStorage.setItem('portfolio-theme', 'light');
        }
      });

      transition.finished.finally(() => {
        document.documentElement.classList.remove(transitionClass);
        setTransitionMode(null);
      });
    } else {
      // Graceful fallback for browsers without View Transitions:
      // 2300ms on desktop/laptop, 2500ms on mobile
      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
      const duration = isDesktop ? 2300 : 2500;
      setTransitionMode(direction);

      setTimeout(() => {
        setIsDarkMode(willBeDark);
        if (willBeDark) {
          document.documentElement.classList.add('dark-mode');
          localStorage.setItem('portfolio-theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark-mode');
          localStorage.setItem('portfolio-theme', 'light');
        }
      }, duration / 2);

      setTimeout(() => {
        setTransitionMode(null);
      }, duration + 50);
    }
  };

  return (
    <div className={`min-h-screen selection:bg-[#EAA827] selection:text-black relative overflow-x-clip font-sans transition-colors duration-500 ${hasEntered ? (isDarkMode ? 'bg-[#0A0C0F] text-[#F3F4F6]' : 'bg-[#EAEAEA] text-[#14171A]') : 'bg-[#0E1318] text-white'
      }`}>

      {/* Desktop: Cartoonish 3D Scroll Room Intro | Mobile: Lightweight Landing Loader */}
      {!hasEntered && (
        isDesktop ? (
          <CartoonLabIntro isDarkMode={isDarkMode} onEnter={handleIntroComplete} />
        ) : (
          <LandingPage onEnter={handleIntroComplete} />
        )
      )}

      {/* Smooth Blur-to-Clear Reveal Overlay Right After Intro Completes */}
      {introBlurReveal && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[100] pointer-events-none transition-all duration-700 ease-out animate-[fadeOutBlur_750ms_ease-out_forwards] ${
            isDarkMode ? 'bg-[#0A0C0F]' : 'bg-[#EAEAEA]'
          }`}
          style={{ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
        />
      )}

      {/* Main 2D Editorial Portfolio Application (Original Full Width + Double Vertical Framing Lines on Both Sides) */}
      <div className={`w-full relative transition-opacity duration-700 ${hasEntered ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
        {/* Left & Right Double Vertical Framing Rails (Desktop Only, Aligned to max-w-7xl Edges Across All Pages) */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-7xl z-30"
        >
          <div
            className={`absolute inset-y-0 left-0 w-1.5 ${
              isDarkMode
                ? 'border-l border-[#EAA827]/65 border-r border-r-white/20'
                : 'border-l border-black/40 border-r border-r-black/15'
            }`}
          />
          <div
            className={`absolute inset-y-0 right-0 w-1.5 ${
              isDarkMode
                ? 'border-r border-[#EAA827]/65 border-l border-l-white/20'
                : 'border-r border-black/40 border-l border-l-black/15'
            }`}
          />
        </div>

        {/* Top Viewport Progressive Blur & Fade Strip */}
        <div
          aria-hidden="true"
          style={{
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 100%)',
          }}
          className={`pointer-events-none fixed top-0 inset-x-0 h-16 sm:h-20 z-40 backdrop-blur-md transition-colors duration-500 ${
            isDarkMode
              ? 'bg-gradient-to-b from-[#0A0C0F]/75 via-[#0A0C0F]/35 to-transparent'
              : 'bg-gradient-to-b from-[#EAEAEA]/80 via-[#EAEAEA]/35 to-transparent'
          }`}
        />

        {/* Bottom Viewport Progressive Blur & Fade Strip (Behind Floating Navbar) */}
        <div
          aria-hidden="true"
          style={{
            maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 100%)',
          }}
          className={`pointer-events-none fixed bottom-0 inset-x-0 h-28 sm:h-32 z-40 backdrop-blur-md transition-colors duration-500 ${
            isDarkMode
              ? 'bg-gradient-to-t from-[#0A0C0F]/75 via-[#0A0C0F]/35 to-transparent'
              : 'bg-gradient-to-t from-[#EAEAEA]/80 via-[#EAEAEA]/35 to-transparent'
          }`}
        />
        <Navbar
          onShowLanding={() => setHasEntered(false)}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
          onNavigateSection={handleNavigateSection}
          onNavigateServices={navigateToServices}
          onNavigateBlog={navigateToBlog}
        />
        {currentView === 'legal' ? (
          <LegalPage
            onBackToHome={navigateToHome}
            initialTab={legalTab}
            isDarkMode={isDarkMode}
          />
        ) : currentView === 'projects' ? (
          <ProjectsPage
            categoryId={projectRoute.categoryId}
            projectId={projectRoute.projectId}
            isDarkMode={isDarkMode}
            onBackToHome={navigateToHome}
            onSelectCategory={navigateToProjectCategory}
            onSelectProject={navigateToProjectDetail}
            onNavigateLegal={navigateToLegal}
          />
        ) : currentView === 'services' ? (
          <ServicesPage
            isDarkMode={isDarkMode}
            onBackToHome={navigateToHome}
            onNavigateLegal={navigateToLegal}
          />
        ) : currentView === 'blog' ? (
          <BlogPage
            isDarkMode={isDarkMode}
            onBackToHome={navigateToHome}
            onNavigateLegal={navigateToLegal}
          />
        ) : (
          <>
            <main>
              <HeroSection hasEntered={hasEntered} />
              <SectionDivider />
              <AboutSection />
              <SectionDivider />
              <CertificationsSection />
              <SectionDivider />
              <ExperienceSection />
              <SectionDivider />
              <SkillsSection />
              <SectionDivider />
              <ProjectsSection
                onOpenCategory={navigateToProjectCategory}
                onOpenProject={navigateToProjectDetail}
              />
              <SectionDivider />
              <ContactSection />
            </main>
            <Footer onNavigateLegal={navigateToLegal} onNavigateBlog={navigateToBlog} />
          </>
        )}
      </div>

      {/* Razor-Thin 1.5px Traveling Boundary Line (Zero Gap, No Thick Frosted Box) */}
      {transitionMode && (
        <div
          className={`fixed inset-x-0 top-0 h-[1.5px] pointer-events-none z-[999999] ${transitionMode === 'to-dark'
            ? 'animate-fog-beam-to-dark'
            : 'animate-fog-beam-to-light'
            }`}
          style={{ viewTransitionName: 'fog-beam' }}
          aria-hidden="true"
        >
          {transitionMode === 'to-dark' ? (
            /* Dark Mode Traveling Line: 1.5px sleek black border */
            <div className="w-full h-full bg-gradient-to-r from-transparent via-[#0A0C0F] to-transparent shadow-[0_0_12px_rgba(0,0,0,0.9)]" />
          ) : (
            /* Light Mode Traveling Line: 1.5px sleek luminous white border */
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_12px_rgba(255,255,255,0.95)]" />
          )}
        </div>
      )}

    </div>
  );
}
