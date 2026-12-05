import React, { useState, useEffect } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from './SocialIcons';

export default function Footer({ onNavigateLegal }) {
  const [currentTime, setCurrentTime] = useState('');

  const handleLegalClick = (e, tab) => {
    if (e && e.preventDefault) e.preventDefault();
    if (onNavigateLegal) {
      onNavigateLegal(tab);
    } else if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('navigate-legal', { detail: tab }));
      window.history.pushState(null, '', `/legal/${tab}`);
    }
  };

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(now);
        setCurrentTime(`${ist} IST`);
      } catch (e) {
        setCurrentTime('IST');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (e, sectionId) => {
    if (e && e.preventDefault) e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', ' ');
  };

  return (
    <footer className="pt-10 sm:pt-14 pb-6 sm:pb-8 bg-[#EAEAEA] text-[#14171A] border-t border-black/15 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header Row: Signature & Philosophy Quote */}
        <div className="pb-8 sm:pb-10 border-b border-black/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-2xl sm:text-3xl font-['Patrick_Hand'] italic font-bold tracking-wide text-[#14171A]">
            Hari Pangi
          </div>
          <p className="text-xs sm:text-sm font-serif italic text-black/65 max-w-xl">
            &ldquo;There is still so much I don&rsquo;t know, and that is exactly what keeps me moving.&rdquo;
          </p>
        </div>

        {/* 4-Column Grid Structure */}
        <div className="pt-8 sm:pt-10 pb-10 sm:pb-12 border-b border-black/15 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">

          {/* Column 1: EXPLORE */}
          <div>
            <h4 className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-black/85 mb-4">
              EXPLORE
            </h4>
            <ul className="space-y-2.5 text-xs font-mono font-medium text-black/65">
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollToSection(e, 'about')}
                  className="hover:text-[#EAA827] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => scrollToSection(e, 'projects')}
                  className="hover:text-[#EAA827] transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  onClick={(e) => scrollToSection(e, 'experience')}
                  className="hover:text-[#EAA827] transition-colors"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  onClick={(e) => scrollToSection(e, 'skills')}
                  className="hover:text-[#EAA827] transition-colors"
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#certifications"
                  onClick={(e) => scrollToSection(e, 'certifications')}
                  className="hover:text-[#EAA827] transition-colors"
                >
                  Certifications
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: PRODUCT */}
          <div>
            <h4 className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-black/85 mb-4">
              PRODUCT
            </h4>
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-black/75">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Building...</span>
            </div>
          </div>

          {/* Column 3: RESOURCES */}
          <div>
            <h4 className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-black/85 mb-4">
              RESOURCES
            </h4>
            <ul className="space-y-2.5 text-xs font-mono font-medium text-black/65">
              <li>
                <span className="hover:text-[#EAA827] cursor-pointer transition-colors">
                  Blog
                </span>
              </li>
              <li>
                <span className="hover:text-[#EAA827] cursor-pointer transition-colors">
                  Templates
                </span>
              </li>
              <li>
                <a
                  href="#education"
                  onClick={(e) => scrollToSection(e, 'education')}
                  className="hover:text-[#EAA827] transition-colors"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: CONNECT */}
          <div>
            <h4 className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-black/85 mb-4">
              CONNECT
            </h4>
            <ul className="space-y-2.5 text-xs font-mono font-medium text-black/65">
              <li>
                <a
                  href="mailto:haripangi335@gmail.com"
                  className="hover:text-[#EAA827] transition-colors"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Hari92004"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EAA827] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/hari-pangi-2b46aa307/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EAA827] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/335_is?t=Ri-3hKx2EMvo9-X_VchYKA&s=09"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EAA827] transition-colors"
                >
                  X
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/h_a_r_i_0_9_"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#EAA827] transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ================= COPYRIGHT & SOCIAL ROW ================= */}
        <div className="py-6 border-b border-black/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-black/60">

          {/* Copyright notice, Location & Legal links */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3.5 gap-y-1">
            <span>&copy; 2026 Hari Pangi. All rights reserved.</span>
            <span className="location-dot text-black dark:text-white/40 font-bold">&bull;</span>
            <span className="location-text font-bold text-black dark:text-white">Odisha, India</span>
            {currentTime && (
              <>
                <span className="location-dot text-black dark:text-white/40 font-bold">&bull;</span>
                <span className="text-[#EAA827] font-bold">{currentTime}</span>
              </>
            )}
            <span className="hidden sm:inline text-black/30 dark:text-white/30">&bull;</span>
            <button
              type="button"
              onClick={(e) => handleLegalClick(e, 'terms')}
              className="text-inherit hover:text-[#EAA827] cursor-pointer transition-colors"
            >
              Terms
            </button>
            <span>&bull;</span>
            <button
              type="button"
              onClick={(e) => handleLegalClick(e, 'privacy')}
              className="text-inherit hover:text-[#EAA827] cursor-pointer transition-colors"
            >
              Privacy
            </button>
            <span>&bull;</span>
            <button
              type="button"
              onClick={(e) => handleLegalClick(e, 'agreement')}
              className="text-inherit hover:text-[#EAA827] cursor-pointer transition-colors"
            >
              Agreement
            </button>
            <span>&bull;</span>
            <button
              type="button"
              onClick={(e) => handleLegalClick(e, 'refund')}
              className="text-inherit hover:text-[#EAA827] cursor-pointer transition-colors"
            >
              Refunds
            </button>
          </div>

          {/* Inline Social Icons */}
          <div className="flex items-center gap-3 text-black/70">
            <a
              href="https://github.com/Hari92004"
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg border border-black/15 hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all"
              aria-label="GitHub"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/hari-pangi-2b46aa307/"
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg border border-black/15 hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://x.com/335_is?t=Ri-3hKx2EMvo9-X_VchYKA&s=09"
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg border border-black/15 hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="mailto:haripangi335@gmail.com"
              className="p-1.5 rounded-lg border border-black/15 hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all"
              aria-label="Email"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://instagram.com/h_a_r_i_0_9_"
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg border border-black/15 hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* ================= NOTHING PHONE DOT-MATRIX DISPLAY: "Hari" ================= */}
        <div className="pt-4 sm:pt-6 pb-0 relative border-t border-black/10 dark:border-white/10">

          {/* Back to Top Circular Button (Positioned at bottom-left) */}
          <div className="absolute left-1 sm:left-2 bottom-2 sm:bottom-3 z-20">
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-black/20 dark:border-white/20 bg-white/70 dark:bg-black/50 backdrop-blur-sm flex items-center justify-center text-black/70 dark:text-white/70 hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black dark:hover:bg-[#EAA827] dark:hover:text-black transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 group"
            >
              <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Dotted Matrix Name Display in Nothing Phone Font: "Hari" (Title Case) */}
          <div className="w-full overflow-hidden select-none py-0 text-center relative">
            {/* Subtle Architectural Hairline Baseline */}
            <div className="absolute bottom-1 inset-x-0 h-[1px] bg-black/10 dark:bg-white/10 pointer-events-none" />

            <span
              className="font-nothing inline-block font-black tracking-[0.06em] sm:tracking-[0.08em] md:tracking-[0.1em] text-[16vw] sm:text-[15vw] md:text-[14vw] lg:text-[170px] xl:text-[210px] leading-none transition-colors duration-300 text-black/25 dark:text-white/20 hover:text-[#EAA827] dark:hover:text-[#EAA827] cursor-default"
              style={{
                fontFamily: "'Doto', 'DotGothic16', monospace, sans-serif",
                fontVariationSettings: "'ROND' 100",
              }}
            >
              Hari
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
