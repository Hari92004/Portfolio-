import React from 'react';
import { GraduationCap, Award, Calendar, Building2 } from 'lucide-react';

export default function EducationSection() {
  const educationList = [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      shortLine: 'B.Tech CSE, GCEK',
      institution: 'Govt. College of Engineering, Kalahandi',
      period: '2023 - 2027',
      status: 'Current Degree',
      score: '8.2 CGPA',
      scoreLabel: 'Current CGPA',
      badgeBg: 'bg-[#EAA827]',
      badgeText: 'text-black',
      description: 'Computer Science',
      level: 'Undergraduate Degree',
      current: true,
    },
    {
      degree: 'Higher Secondary Education (+2 Science)',
      shortLine: '+2 Science, Ravenshaw HSS',
      institution: 'Ravenshaw Higher Secondary School, Cuttack',
      period: '2020 - 2022',
      status: 'Completed',
      score: '69.17%',
      scoreLabel: 'Final Percentage',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      description: 'Math, Science, Electronics',
      level: 'Higher Secondary',
      current: false,
    },
    {
      degree: 'Matriculation Education (Class X)',
      shortLine: 'Class X, Madhusudan HS',
      institution: 'Madhusudan High School, Motu',
      period: '2020',
      status: 'Completed',
      score: '64.67%',
      scoreLabel: 'Final Percentage',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      description: 'Math, Science, Social Studies',
      level: 'High School',
      current: false,
    },
  ];

  return (
    <section id="education" className="py-14 sm:py-20 lg:py-24 bg-[#EAEAEA] text-[#14171A] relative">
      
      {/* Right Vertical Margin Label */}
      <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        EDUCATION &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Top Header Pill */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-black/60">
            Education
          </span>
          <div className="w-8 h-[1.5px] bg-black/20" />
          <span className="w-5 h-5 rounded-full border border-black/30 flex items-center justify-center text-[10px] font-mono font-bold text-black/60">&gt;</span>
        </div>

        {/* Section Headline */}
        <div className="mb-8 sm:mb-12">
          <span className="text-3xl sm:text-4xl font-serif font-black text-[#EAA827] leading-none select-none inline-block mr-1">
            &ldquo;
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl poppins-black tracking-tight text-[#14171A] inline-block">
            ACADEMIC{' '}
            <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-xl bg-[#EAA827] text-black text-xl sm:text-3xl lg:text-4xl poppins-black inline-block align-middle shadow-sm mx-1">
              BACKGROUND
            </span>
            <span className="text-[#EAA827]">.</span>
          </h2>
        </div>

        {/* ================= PHONE / MOBILE VIEW: COMPACT ONE-LINE TEXT LIST ================= */}
        <div className="block md:hidden rounded-2xl bg-white border border-black/15 shadow-sm divide-y divide-black/10 overflow-hidden">
          {educationList.map((item, index) => (
            <div
              key={index}
              className="px-4 py-3.5 flex items-center justify-between gap-2.5"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="text-[11px] font-mono font-bold text-[#EAA827] shrink-0">
                  {item.period}
                </span>
                <span className="text-black/30 text-xs shrink-0">&bull;</span>
                <span className="text-xs font-bold text-[#14171A] truncate">
                  {item.shortLine}
                </span>
              </div>
              <span className={`shrink-0 text-[10px] font-mono font-black px-2 py-0.5 rounded-full ${item.badgeBg} ${item.badgeText} shadow-sm`}>
                {item.score}
              </span>
            </div>
          ))}
        </div>

        {/* ================= DESKTOP VIEW: 3-CARD EDITORIAL GRID ================= */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {educationList.map((item, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                item.current
                  ? 'bg-white border-2 border-[#14171A] shadow-md hover:shadow-xl hover:-translate-y-1'
                  : 'bg-white/80 border border-black/15 shadow-sm hover:shadow-md hover:border-black/30 hover:-translate-y-0.5'
              }`}
            >
              <div>
                {/* Degree / Examination Title */}
                <h3 className="text-lg sm:text-xl poppins-bold text-[#14171A] leading-snug mb-2.5">
                  {item.degree}
                </h3>

                {/* Institution */}
                <div className="flex items-start gap-1.5 text-xs sm:text-sm font-sans font-medium text-black/75 mb-3.5">
                  <Building2 className="w-4 h-4 text-black/50 shrink-0 mt-0.5" />
                  <span>{item.institution}</span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-[13px] font-sans text-black/70 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bottom Card Footer: Year on Left & Score Badge on Right */}
              <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-black/75 whitespace-nowrap shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-[#EAA827] shrink-0" />
                  <span>{item.period}</span>
                </div>
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-black shadow-sm whitespace-nowrap shrink-0 ${item.badgeBg} ${item.badgeText}`}>
                  <Award className="w-3.5 h-3.5" />
                  <span>{item.score}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
