import React from 'react';
import { ArrowRight } from 'lucide-react';
import { projectCategories } from '../data/projectsData';
import BlurReveal from './BlurReveal';
import LetterPopText from './LetterPopText';

export default function ProjectsSection({ onOpenCategory, onOpenProject }) {
  // Featured showcase on Home: AI Caption Generator -> Autonomous Driving -> DRDO Signal GUI -> Web Scraper
  const aiml = projectCategories.find((c) => c.id === 'aiml');

  const featuredProjects = [
    { categoryId: aiml.id, categoryLabel: aiml.shortTitle, ...aiml.items[0] },
    { categoryId: aiml.id, categoryLabel: aiml.shortTitle, ...aiml.items[1] },
    { categoryId: aiml.id, categoryLabel: 'Signal Processing', ...aiml.items[2] },
    { categoryId: aiml.id, categoryLabel: 'Automation', ...aiml.items[3] },
  ];

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#EAEAEA] text-[#14171A] relative scroll-mt-6 sm:scroll-mt-10"
    >
      {/* Editorial Right Vertical Running Text Margin */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        SELECTED WORKS &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <BlurReveal>
          <div className="flex flex-col items-start mb-8 sm:mb-10">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EAA827] text-black text-xs font-mono font-bold uppercase tracking-wider mb-4 shadow-sm">
              <span>PORTFOLIO WORK</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-4xl sm:text-5xl font-serif font-black text-[#EAA827] leading-none select-none">
                &ldquo;
              </span>
              <h2 className="text-4xl sm:text-5xl poppins-black tracking-tight text-[#14171A]">
                <LetterPopText text="PROJECTS" /><span className="text-[#EAA827]">.</span>
              </h2>
            </div>

            <p className="mt-2.5 text-black/70 max-w-2xl text-sm sm:text-base poppins-medium leading-relaxed">
              Production-ready software and hardware architectures built across AI/ML, embedded systems, full-stack web, and autonomous robotics.
            </p>
          </div>
        </BlurReveal>

        {/* Horizontal Project List Rows (AI/ML -> Embedded -> Full-Stack -> Robotics) */}
        <div className="space-y-3.5">
          {featuredProjects.map((item, idx) => (
            <BlurReveal key={`${item.categoryId}-${item.id}`} delay={idx * 90}>
              <div
                onClick={() =>
                  onOpenProject
                    ? onOpenProject(item.categoryId, item.id)
                    : onOpenCategory && onOpenCategory(item.categoryId)
                }
                className="rounded-2xl p-3.5 sm:p-4 bg-white border border-black/10 shadow-sm hover:border-black hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.015] transition-all duration-300 ease-out cursor-pointer flex items-center justify-between gap-4 group"
              >
              <div className="flex items-center gap-4 min-w-0 flex-1">
                {/* Small Square Thumbnail */}
                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-black/10 shrink-0"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="eager"
                  />
                </div>

                {/* Title & Subtitle */}
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold font-display text-[#14171A] group-hover:text-[#EAA827] transition-colors truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-black/55 truncate mt-0.5">
                    {item.categoryLabel} &bull; {item.subtitle}
                  </p>
                </div>
              </div>

              {/* Details Pill Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onOpenProject) {
                    onOpenProject(item.categoryId, item.id);
                  } else if (onOpenCategory) {
                    onOpenCategory(item.categoryId);
                  }
                }}
                className="px-4 py-1.5 rounded-full text-xs font-mono font-bold border border-black/15 dark:border-white/20 bg-black/[0.04] dark:bg-white/10 text-[#14171A] dark:text-white group-hover:bg-[#EAA827] group-hover:border-[#EAA827] group-hover:text-black transition-all shrink-0 cursor-pointer"
              >
                Details
              </button>
            </div>
            </BlurReveal>
          ))}
        </div>

        {/* Bottom "View All Projects ->" Action */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => onOpenCategory && onOpenCategory('aiml')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-black/70 hover:text-[#EAA827] transition-colors cursor-pointer group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
