import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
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
        path.startsWith('/projects')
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

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('navigate-legal', handleNavigateLegal);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('navigate-legal', handleNavigateLegal);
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
    <div className={`min-h-screen selection:bg-[#EAA827] selection:text-black relative overflow-x-hidden font-sans transition-colors duration-500 ${hasEntered ? (isDarkMode ? 'bg-[#0A0C0F] text-[#F3F4F6]' : 'bg-[#EAEAEA] text-[#14171A]') : 'bg-[#04151F] text-white'
      }`}>

      {/* 3D Cinematic Landing Screen (Only runs until entered) */}
      {!hasEntered && (
        <LandingPage onEnter={() => setHasEntered(true)} />
      )}

      {/* Main 2D Editorial Portfolio Application */}
      <div className={`transition-opacity duration-700 border-x ${isDarkMode ? 'border-white/15' : 'border-black/15'} ${hasEntered ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar
          onShowLanding={() => setHasEntered(false)}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
          onNavigateSection={handleNavigateSection}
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
            <Footer onNavigateLegal={navigateToLegal} />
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
