import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronRight, CheckCircle2, Layers } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ContactSection from './ContactSection';
import Footer from './Footer';
import { projectCategories, getCategoryById, getProjectByIds } from '../data/projectsData';

export default function ProjectsPage({
  categoryId = 'aiml',
  projectId = null,
  isDarkMode,
  onBackToHome,
  onSelectCategory,
  onSelectProject,
  onNavigateLegal,
}) {
  const activeCategory = getCategoryById(categoryId);
  const { project: activeProject } = projectId
    ? getProjectByIds(categoryId, projectId)
    : { project: null };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryId, projectId]);

  const subtleText = isDarkMode ? 'text-white/60' : 'text-black/60';
  const bodyText = isDarkMode ? 'text-white/80' : 'text-black/75';
  const headingText = isDarkMode ? 'text-white' : 'text-[#14171A]';
  const cardSurface = isDarkMode
    ? 'bg-[#12151A] border-white/15 text-white'
    : 'bg-white/95 border-black/10 text-[#14171A]';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0C0F] text-[#F3F4F6]' : 'bg-[#EAEAEA] text-[#14171A]'
        }`}
    >
      {/* Top Sticky Navigation & Breadcrumb Bar */}
      <div
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0C0F]/90 border-white/10' : 'bg-[#EAEAEA]/90 border-black/10'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => (activeProject ? onSelectCategory(activeCategory.id) : onBackToHome())}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono font-bold hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-xs cursor-pointer group shrink-0 ${isDarkMode
              ? 'border-white/15 bg-white/5 text-white'
              : 'border-black/15 bg-white text-[#14171A]'
              }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>{activeProject ? `Back to ${activeCategory.shortTitle}` : 'Back to Portfolio'}</span>
          </button>

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className={`hidden sm:flex items-center gap-1.5 text-xs font-mono truncate ${subtleText}`}
          >
            <button
              type="button"
              onClick={onBackToHome}
              className="hover:text-[#EAA827] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
            <button
              type="button"
              onClick={() => onSelectCategory(activeCategory.id)}
              className={`hover:text-[#EAA827] transition-colors cursor-pointer ${!activeProject ? `font-bold ${headingText}` : ''
                }`}
            >
              {activeCategory.title}
            </button>
            {activeProject && (
              <>
                <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
                <span className={`font-bold truncate ${headingText}`}>
                  {activeProject.title}
                </span>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* ================= LEVEL 3: SINGLE PROJECT DETAIL VIEW ================= */}
      {activeProject ? (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16">
          {/* Mobile Breadcrumb */}
          <div className={`flex sm:hidden items-center gap-1.5 text-[11px] font-mono mb-4 flex-wrap ${subtleText}`}>
            <button type="button" onClick={onBackToHome} className="hover:text-[#EAA827]">
              Home
            </button>
            <ChevronRight className="w-3 h-3 opacity-50" />
            <button
              type="button"
              onClick={() => onSelectCategory(activeCategory.id)}
              className="hover:text-[#EAA827]"
            >
              {activeCategory.shortTitle}
            </button>
            <ChevronRight className="w-3 h-3 opacity-50" />
            <span className={`font-bold ${headingText}`}>{activeProject.title}</span>
          </div>

          {/* Project Header Row */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAA827] text-black text-[11px] font-mono font-bold uppercase tracking-wider mb-3 shadow-xs">
                {activeCategory.shortTitle}
              </div>
              <h1 className={`text-3xl sm:text-4xl lg:text-5xl poppins-black tracking-tight leading-tight ${headingText}`}>
                {activeProject.title}
              </h1>
              <p className={`mt-2 text-xs sm:text-sm font-mono ${subtleText}`}>
                {activeProject.subtitle}
              </p>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 mt-5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold border ${isDarkMode
                      ? 'bg-white/5 border-white/15 text-white/85'
                      : 'bg-white border-black/10 text-[#14171A] shadow-2xs'
                      }`}
                  >
                    <Layers className="w-3 h-3 text-[#EAA827]" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons: Live Demo & Source */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold border transition-all ${isDarkMode
                  ? 'bg-[#EAA827] border-[#EAA827] text-black hover:bg-[#f2b841]'
                  : 'bg-[#EAA827] border-[#EAA827] text-black hover:bg-[#d8981e]'
                  } shadow-sm`}
              >
                <ArrowUpRight className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
              <a
                href={activeProject.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold border transition-all ${isDarkMode
                  ? 'bg-white/5 border-white/20 text-white hover:border-[#EAA827] hover:text-[#EAA827]'
                  : 'bg-white border-black/15 text-[#14171A] hover:border-[#EAA827] hover:text-[#EAA827]'
                  } shadow-sm`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source</span>
              </a>
            </div>
          </div>

          {/* Preview Visual */}
          <div className={`rounded-3xl border overflow-hidden shadow-md mb-8 ${cardSurface}`}>
            <div className="w-full h-60 sm:h-80 md:h-96 overflow-hidden" style={{ backgroundColor: '#FFFFFF' }}>
              <img
                src={activeProject.thumbnail}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Overview & Engineering Highlights */}
          <div className={`rounded-3xl p-6 sm:p-8 border shadow-sm space-y-6 ${cardSurface}`}>
            <div>
              <h2 className={`text-xs font-mono font-extrabold uppercase tracking-widest mb-2.5 text-[#EAA827]`}>
                Project Overview
              </h2>
              <p className={`text-sm sm:text-base font-sans leading-relaxed ${bodyText}`}>
                {activeProject.overview}
              </p>
            </div>

            {activeProject.howItWorks && activeProject.howItWorks.length > 0 && (
              <div className={`pt-6 border-t ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
                <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest mb-3.5 text-[#EAA827]`}>
                  How It Works
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeProject.howItWorks.map((stepItem, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border ${isDarkMode
                        ? 'bg-white/[0.03] border-white/10'
                        : 'bg-black/[0.02] border-black/10'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-[#EAA827] text-black text-[10px] font-mono font-black">
                          {stepItem.step}
                        </span>
                        <h4 className={`text-xs sm:text-sm font-bold font-display ${headingText}`}>
                          {stepItem.title}
                        </h4>
                      </div>
                      <p className={`text-xs font-sans leading-relaxed ${bodyText}`}>
                        {stepItem.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={`pt-6 border-t ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
              <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest mb-3.5 ${headingText}`}>
                Key Engineering Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProject.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 p-3.5 rounded-2xl border text-xs sm:text-sm font-sans leading-relaxed ${isDarkMode
                      ? 'bg-white/[0.03] border-white/10 text-white/85'
                      : 'bg-black/[0.02] border-black/10 text-black/80'
                      }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EAA827] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= LEVEL 2: CATEGORY PROJECT LIST VIEW ================= */
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16">
          {/* Header */}
          <div className="mb-8">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EAA827] text-black text-xs font-mono font-bold uppercase tracking-wider mb-3 shadow-xs">
              <span>{activeCategory.category}</span>
            </div>
            <h1 className={`text-3xl sm:text-5xl poppins-black tracking-tight leading-tight ${headingText}`}>
              {activeCategory.title}
              <span className="text-[#EAA827]">.</span>
            </h1>
            <p className={`mt-2.5 text-sm sm:text-base max-w-2xl font-sans leading-relaxed ${bodyText}`}>
              {activeCategory.description}
            </p>
          </div>

          {/* Category Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {projectCategories.map((cat) => {
              const isCurrent = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer border ${isCurrent
                    ? 'bg-[#EAA827] border-[#EAA827] text-black shadow-sm'
                    : isDarkMode
                      ? 'bg-white/5 border-white/15 text-white/75 hover:border-[#EAA827] hover:text-white'
                      : 'bg-white border-black/15 text-black/75 hover:border-[#EAA827] hover:text-black'
                    }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>

          {/* 4 Project List Rows (Matching Reference Pattern in Portfolio UI) */}
          <div className="space-y-3.5">
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectProject(activeCategory.id, item.id)}
                className={`rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 group ${cardSurface} hover:border-[#EAA827] hover:shadow-md hover:-translate-y-0.5`}
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  {/* Small Square Thumbnail */}
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border shrink-0 ${isDarkMode ? 'border-white/15' : 'border-black/10'
                      }`}
                    style={{ backgroundColor: '#FFFFFF' }}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="min-w-0">
                    <h2
                      className={`text-sm sm:text-base font-bold font-display truncate group-hover:text-[#EAA827] transition-colors ${headingText}`}
                    >
                      {item.title}
                    </h2>
                    <p className={`text-xs font-mono truncate mt-0.5 ${subtleText}`}>
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Details Pill Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(activeCategory.id, item.id);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold border transition-all shrink-0 cursor-pointer ${isDarkMode
                    ? 'bg-white/5 border-white/20 text-white group-hover:bg-[#EAA827] group-hover:border-[#EAA827] group-hover:text-black'
                    : 'bg-[#EAEAEA]/60 border-black/15 text-[#14171A] group-hover:bg-[#EAA827] group-hover:border-[#EAA827] group-hover:text-black'
                    }`}
                >
                  Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <ContactSection />
      <Footer onNavigateLegal={onNavigateLegal} />
    </div>
  );
}
