import React, { useState, useEffect, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import fallbackData from '../data/githubContributions.json';

export default function GithubContributions() {
  const [data, setData] = useState(fallbackData);

  // Attempt live refresh from public API, safely falling back to bundled JSON
  useEffect(() => {
    let isMounted = true;
    fetch('https://github-contributions-api.jogruber.de/v4/Hari92004?y=last')
      .then((res) => {
        if (!res.ok) throw new Error('Network response not ok');
        return res.json();
      })
      .then((apiData) => {
        if (isMounted && apiData?.contributions?.length) {
          setData(apiData);
        }
      })
      .catch(() => {
        // Graceful silent fallback to bundled high-accuracy JSON
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const contributions = data?.contributions || [];
  const totalCount = data?.total?.lastYear || 206;

  // Group 365+ days into columns of 7-day weeks
  const { weeks, monthHeaders } = useMemo(() => {
    const w = [];
    let currentWeek = [];

    contributions.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        w.push(currentWeek);
        currentWeek = [];
      }
    });
    if (currentWeek.length > 0) {
      w.push(currentWeek);
    }

    // Determine month labels positioned above week columns
    const mHeaders = [];
    let lastMonth = null;

    w.forEach((week, weekIdx) => {
      if (week[0]?.date) {
        const parts = week[0].date.split('-');
        const monthNum = parseInt(parts[1], 10);
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const mName = monthNames[monthNum - 1];

        if (mName !== lastMonth) {
          mHeaders.push({ index: weekIdx, name: mName });
          lastMonth = mName;
        }
      }
    });

    return { weeks: w, monthHeaders: mHeaders };
  }, [contributions]);

  const getSquareColor = (level) => {
    switch (level) {
      case 1:
        return 'bg-[#EAA827]/30 hover:ring-1 hover:ring-[#EAA827]';
      case 2:
        return 'bg-[#EAA827]/60 hover:ring-1 hover:ring-[#EAA827]';
      case 3:
        return 'bg-[#EAA827]/85 hover:ring-1 hover:ring-[#EAA827]';
      case 4:
        return 'bg-[#EAA827] shadow-[0_0_6px_rgba(234,168,39,0.5)] hover:ring-1 hover:ring-[#EAA827]';
      default:
        return 'bg-black/10 hover:ring-1 hover:ring-black/30';
    }
  };

  return (
    <section id="contributions" className="py-14 sm:py-20 lg:py-24 bg-[#EAEAEA] text-[#14171A] relative scroll-mt-6 sm:scroll-mt-10">
      
      {/* Editorial Right Vertical Running Text Margin */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        CONTRIBUTIONS &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-black/60">
                Activity
              </span>
              <div className="w-8 h-[1.5px] bg-black/20" />
              <span className="w-5 h-5 rounded-full border border-black/30 flex items-center justify-center text-[10px] font-mono font-bold text-black/60">&gt;</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl poppins-black tracking-tight text-[#14171A]">
              GitHub Contributions<span className="text-[#EAA827]">.</span>
            </h2>
            <p className="mt-1.5 text-black/65 text-xs sm:text-sm font-sans font-medium">
              Public activity &amp; commit history
            </p>
          </div>

          {/* GitHub Profile Link Pill */}
          <a
            href="https://github.com/Hari92004"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 bg-white text-xs font-mono font-bold text-[#14171A] hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-xs w-fit"
            aria-label="View Hari Pangi's GitHub Profile"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Heatmap Card Container */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-black/15 shadow-sm p-4 sm:p-6 lg:p-7 overflow-hidden transition-all">
          
          {/* Scrollable Container with Hidden Scrollbar */}
          <div className="overflow-x-auto no-scrollbar pb-1">
            <div className="min-w-[700px] w-full">
              
              {/* Month Labels Header Row */}
              <div className="relative h-5 mb-2 text-[11px] font-mono font-bold text-black/50 select-none">
                {monthHeaders.map((m, idx) => (
                  <span
                    key={idx}
                    className="absolute"
                    style={{ left: `${(m.index / weeks.length) * 100}%` }}
                  >
                    {m.name}
                  </span>
                ))}
              </div>

              {/* 7-Row Week-Column Contribution Squares Grid */}
              <div className="flex gap-[3px] sm:gap-[3.5px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px] sm:gap-[3.5px] flex-1">
                    {week.map((day, dIdx) => (
                      <div
                        key={dIdx}
                        className={`aspect-square w-full rounded-[2.5px] transition-all cursor-pointer ${getSquareColor(day.level)}`}
                        title={`${day.count} contributions on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Bottom Card Footer: Source & Legend */}
          <div className="mt-5 pt-4 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-black/60">
            <div>
              <span className="font-bold text-black/80">Fig. 2.</span>{' '}
              <span>{totalCount} contributions, 16.11.2025 &mdash; 15.11.2026. Source:{' '}</span>
              <a
                href="https://github.com/Hari92004"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-[#EAA827] transition-colors font-bold text-black/85"
              >
                GitHub
              </a>
              .
            </div>

            {/* Legend: Less -> More with Warm Gold Theme Progression */}
            <div className="flex items-center gap-1.5 text-[11px] font-mono">
              <span>Less</span>
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-black/10 dark:bg-white/10" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-[#EAA827]/30" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-[#EAA827]/60" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-[#EAA827]/85" />
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-[#EAA827] shadow-[0_0_6px_rgba(234,168,39,0.5)]" />
              <span>More</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
