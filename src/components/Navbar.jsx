import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Briefcase,
  Layers,
  BookOpen,
  FileText,
  ChevronDown,
  Sun,
  Moon,
  User, 
  GraduationCap, 
  FileBadge, 
  FolderGit2 
} from 'lucide-react';

export default function Navbar({ onShowLanding, isDarkMode, onToggleTheme, onNavigateSection }) {
  const [isWorksOpen, setIsWorksOpen] = useState(false);
  const desktopWorksRef = useRef(null);
  const mobileWorksRef = useRef(null);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsWorksOpen(true);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsWorksOpen(false);
    }, 220);
  };

  // Close dropdown on click outside (works accurately on both desktop and mobile)
  useEffect(() => {
    const handleClickOutside = (event) => {
      const inDesktop = desktopWorksRef.current && desktopWorksRef.current.contains(event.target);
      const inMobile = mobileWorksRef.current && mobileWorksRef.current.contains(event.target);
      if (!inDesktop && !inMobile) {
        setIsWorksOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Close dropdown automatically when user actually scrolls the page (with 8px threshold)
  useEffect(() => {
    let lastScrollY = typeof window !== 'undefined' ? (window.pageYOffset || document.documentElement.scrollTop || 0) : 0;

    const handleScroll = () => {
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (Math.abs(currentScrollY - lastScrollY) > 8) {
        setIsWorksOpen(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (e, sectionId) => {
    if (e && e.preventDefault) e.preventDefault();
    setIsWorksOpen(false);

    if (onNavigateSection) {
      onNavigateSection(sectionId);
      return;
    }

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
      window.history.pushState(null, '', '#home');
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      // 1. Native smooth scrollIntoView (finds the exact scroll container on all mobile devices)
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // 2. Dual fallback: Window pixel offset scroll
      const rect = el.getBoundingClientRect();
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const targetTop = rect.top + currentScroll - 24;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });

      window.history.pushState(null, '', `#${sectionId}`);
    } else {
      window.location.hash = `#${sectionId}`;
    }
  };

  const scrollToHome = (e) => scrollToSection(e, 'home');
  const scrollToAbout = (e) => scrollToSection(e, 'about');
  const scrollToEducation = (e) => scrollToSection(e, 'education');
  const scrollToCertifications = (e) => scrollToSection(e, 'certifications');
  const scrollToProjects = (e) => scrollToSection(e, 'projects');

  return (
    /* Floating Bottom Navigation Pill Bar */
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto max-w-[95vw]">
      <nav className={`relative flex items-center rounded-full px-3.5 sm:px-6 py-2 shadow-2xl select-none transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#121518]/90 backdrop-blur-xl border-2 border-[#EAA827]/80 text-white shadow-[0_10px_40px_rgba(0,0,0,0.8)]'
          : 'bg-white/95 backdrop-blur-md border-2 border-[#EAA827] text-[#14171A] shadow-[0_8px_30px_rgba(234,168,39,0.22)]'
      }`}>
        
        {/* ================= DESKTOP VIEW: TEXT BUTTONS WITH DROPDOWN & UTILITY ICONS ================= */}
        <div className="hidden md:flex items-center gap-1 sm:gap-2">
          {/* Home */}
          <button
            type="button"
            onClick={scrollToHome}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black transition-all rounded-full cursor-pointer whitespace-nowrap ${
              isDarkMode ? 'text-white' : 'text-[#14171A]'
            }`}
          >
            HOME
          </button>

          {/* Works with Dropdown Container */}
          <div 
            ref={desktopWorksRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setIsWorksOpen((prev) => !prev)}
              className={`flex items-center gap-1 px-3.5 py-1.5 text-xs font-mono font-bold transition-all rounded-full cursor-pointer whitespace-nowrap group ${
                isWorksOpen 
                  ? 'bg-[#EAA827] text-black' 
                  : isDarkMode 
                  ? 'text-white hover:bg-[#EAA827] hover:text-black' 
                  : 'text-[#14171A] hover:bg-[#EAA827] hover:text-black'
              }`}
            >
              <span>WORKS</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isWorksOpen 
                  ? 'rotate-180 text-black' 
                  : isDarkMode 
                  ? 'text-white/70 group-hover:text-black' 
                  : 'text-[#14171A]/70 group-hover:text-black'
              }`} />
            </button>

            {/* Works Dropdown Menu (Opens Upward Above Navbar with Zero-Gap Hover Bridge) */}
            {isWorksOpen && (
              <div 
                className="absolute bottom-full left-1/2 -translate-x-1/2 pb-2.5 w-48 z-50 animate-in fade-in zoom-in-95 duration-150"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className={`w-full rounded-2xl shadow-2xl p-1.5 flex flex-col gap-0.5 ${
                  isDarkMode
                    ? 'bg-[#16191E]/95 backdrop-blur-xl border-2 border-[#EAA827]/70 text-white'
                    : 'bg-white/95 backdrop-blur-md border-2 border-orange-400/70 text-[#14171A]'
                }`}>
                  {/* About */}
                  <button
                    type="button"
                    onClick={scrollToAbout}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <User className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>About</span>
                  </button>

                  {/* Education */}
                  <button
                    type="button"
                    onClick={scrollToEducation}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>Education</span>
                  </button>

                  {/* Certification */}
                  <button
                    type="button"
                    onClick={scrollToCertifications}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <FileBadge className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>Certification</span>
                  </button>

                  {/* Projects */}
                  <button
                    type="button"
                    onClick={scrollToProjects}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <FolderGit2 className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>Projects</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Services (Standalone Button, No Page Route) */}
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black transition-all rounded-full cursor-pointer whitespace-nowrap ${
              isDarkMode ? 'text-white' : 'text-[#14171A]'
            }`}
          >
            SERVICES
          </button>

          {/* Blog (Standalone Button, No Page Route) */}
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black transition-all rounded-full cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
              }`}
          >
            BLOG
          </button>

          {/* Resume (Standalone Button, No Page Route) */}
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black transition-all rounded-full cursor-pointer whitespace-nowrap ${
              isDarkMode ? 'text-white' : 'text-[#14171A]'
            }`}
          >
            RESUME
          </button>

          {/* Vertical Separator */}
          <div className={`h-4 w-[1.5px] mx-1.5 flex-shrink-0 ${isDarkMode ? 'bg-white/20' : 'bg-black/15'}`} />

          {/* Theme / Sun/Moon Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Frosted Dark Mode"}
            className={`p-1.5 rounded-full transition-all cursor-pointer flex-shrink-0 ${
              isDarkMode 
                ? 'text-[#EAA827] hover:bg-white/10' 
                : 'text-[#14171A]/75 hover:text-black hover:bg-black/5'
            }`}
          >
            {isDarkMode ? <Moon className="w-4 h-4 text-[#EAA827]" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>

        {/* ================= PHONE / MOBILE VIEW: COMPACT ICONS ================= */}
        <div className="flex md:hidden items-center gap-1 sm:gap-2">
          {/* Home */}
          <button
            type="button"
            title="Home"
            onClick={scrollToHome}
            className={`p-2 rounded-full transition-all cursor-pointer ${
              isDarkMode ? 'text-white hover:bg-[#EAA827] hover:text-black' : 'text-[#14171A] hover:bg-[#EAA827] hover:text-black'
            }`}
          >
            <Home className="w-4 h-4" />
          </button>

          {/* Works Icon with Mobile Dropdown Popup */}
          <div ref={mobileWorksRef} className="relative">
            <button
              type="button"
              title="Works"
              onClick={() => setIsWorksOpen((prev) => !prev)}
              className={`p-2 rounded-full transition-all cursor-pointer ${
                isWorksOpen 
                  ? 'bg-[#EAA827] text-black' 
                  : isDarkMode 
                  ? 'text-white/80 hover:bg-[#EAA827] hover:text-black' 
                  : 'text-[#14171A]/80 hover:bg-[#EAA827] hover:text-black'
              }`}
            >
              <Briefcase className="w-4 h-4" />
            </button>

            {/* Mobile Dropdown Popup (Zero-Gap Hover Bridge) */}
            {isWorksOpen && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 pb-2.5 w-44 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className={`w-full rounded-2xl shadow-2xl p-1.5 flex flex-col gap-0.5 ${
                  isDarkMode
                    ? 'bg-[#16191E]/95 backdrop-blur-xl border-2 border-[#EAA827]/70 text-white'
                    : 'bg-white/95 backdrop-blur-md border-2 border-orange-400/70 text-[#14171A]'
                }`}>
                  <button
                    type="button"
                    onClick={scrollToAbout}
                    className={`w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <User className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>About</span>
                  </button>
                  <button
                    type="button"
                    onClick={scrollToEducation}
                    className={`w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>Education</span>
                  </button>
                  <button
                    type="button"
                    onClick={scrollToCertifications}
                    className={`w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <FileBadge className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>Certification</span>
                  </button>
                  <button
                    type="button"
                    onClick={scrollToProjects}
                    className={`w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-mono font-bold hover:bg-[#EAA827] hover:text-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                      }`}
                  >
                    <FolderGit2 className="w-3.5 h-3.5 text-[#EAA827]" />
                    <span>Projects</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Services (No Page Route) */}
          <button
            type="button"
            title="Services"
            onClick={(e) => e.preventDefault()}
            className={`p-2 rounded-full transition-all cursor-pointer ${
              isDarkMode ? 'text-white/80 hover:bg-[#EAA827] hover:text-black' : 'text-[#14171A]/80 hover:bg-[#EAA827] hover:text-black'
            }`}
          >
            <Layers className="w-4 h-4" />
          </button>

          {/* Blog (No Page Route) */}
          <button
            type="button"
            title="Blog"
            onClick={(e) => e.preventDefault()}
            className={`p-2 rounded-full transition-all cursor-pointer ${
              isDarkMode ? 'text-white/80 hover:bg-[#EAA827] hover:text-black' : 'text-[#14171A]/80 hover:bg-[#EAA827] hover:text-black'
            }`}
          >
            <BookOpen className="w-4 h-4" />
          </button>

          {/* Resume (No Page Route) */}
          <button
            type="button"
            title="Resume"
            onClick={(e) => e.preventDefault()}
            className={`p-2 rounded-full transition-all cursor-pointer ${
              isDarkMode ? 'text-white/80 hover:bg-[#EAA827] hover:text-black' : 'text-[#14171A]/80 hover:bg-[#EAA827] hover:text-black'
            }`}
          >
            <FileText className="w-4 h-4" />
          </button>

          {/* Vertical Separator */}
          <div className={`h-4 w-[1px] mx-0.5 flex-shrink-0 ${isDarkMode ? 'bg-white/20' : 'bg-black/15'}`} />

          {/* Theme */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Frosted Dark Mode"}
            className={`p-2 rounded-full transition-all cursor-pointer flex-shrink-0 ${
              isDarkMode 
                ? 'text-[#EAA827] hover:bg-[#EAA827] hover:text-black' 
                : 'text-[#14171A]/80 hover:bg-[#EAA827] hover:text-black'
            }`}
          >
            {isDarkMode ? <Moon className="w-4 h-4 text-[#EAA827]" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>

      </nav>
    </div>
  );
}
