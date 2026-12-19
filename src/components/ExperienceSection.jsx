import React, { useState, useEffect } from 'react';
import { Briefcase, Calendar, MapPin, X, ChevronRight, Layers, Cpu, ArrowUpRight, Clock, Building2, Terminal } from 'lucide-react';
import BlurReveal from './BlurReveal';
import LetterPopText from './LetterPopText';

export default function ExperienceSection() {
  const [selectedExp, setSelectedExp] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedExp(null);
      }
    };
    if (selectedExp) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedExp]);

  const experiences = [
    {
      id: 'drdo',
      role: 'Signal Processing Intern',
      organization: 'DRDO – PXE Chandipur',
      shortOrg: 'DRDO PXE',
      domain: 'Signal Processing',
      duration: '1 Month',
      period: '18 May – 17 June 2026',
      type: 'Onsite R&D • Chandipur',
      logo: '/assets/certifications/drdo-logo.png',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      featured: true,
      project: 'Doppler Radar & Acoustic Signal Processing GUI',
      summary: 'Developed an interactive signal analysis GUI and executed digital filtering pipelines for radar and acoustic wave telemetry.',
      highlights: [
        'Developed an interactive GUI for signal analysis.',
        'Worked with FFT, STFT and digital filtering.',
        'Analysed radar and acoustic signals.',
        'Implemented signal visualization and preprocessing.',
      ],
      technologies: ['Python', 'MATLAB', 'NumPy', 'SciPy', 'Matplotlib'],
    },
    {
      id: 'uptoskill',
      role: 'AI/ML Intern',
      organization: 'UptoSkill',
      shortOrg: 'UptoSkill',
      domain: 'Artificial Intelligence & Machine Learning',
      duration: '3 Months',
      period: 'February – May 2026',
      type: 'Remote Internship',
      logo: '/assets/certifications/uptoskill-logo.png',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      featured: false,
      project: 'AI Caption Generator',
      summary: 'Engineered vision-language deep learning models to generate natural language image captions with high semantic fidelity.',
      highlights: [
        'Developed an AI application to generate image descriptions.',
        'Integrated BLIP for image caption generation.',
        'Used CLIP for image-text understanding.',
        'Built a FastAPI backend.',
        'Implemented offline AI model inference.',
      ],
      technologies: ['Python', 'FastAPI', 'BLIP', 'CLIP', 'PyTorch', 'Computer Vision'],
    },
    {
      id: 'learncorp',
      role: 'IoT Intern',
      organization: 'LearnCorp',
      shortOrg: 'LearnCorp',
      domain: 'Internet of Things (IoT)',
      duration: '1 Month',
      period: 'May – June 2025',
      type: 'Remote Internship',
      logo: '/assets/certifications/learncorp-logo.png',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      featured: false,
      project: 'Smart Home Autonomous Automation System',
      summary: 'Architected sensor-driven microcontroller automation logic to control home appliances with autonomous triggers.',
      highlights: [
        'Developed an IoT-based smart home automation concept.',
        'Worked with sensors and microcontrollers.',
        'Explored automatic appliance control.',
        'Implemented sensor-based automation logic.',
      ],
      technologies: ['IoT', 'Microcontrollers', 'Sensors', 'Embedded Systems', 'Home Automation'],
    },
  ];

  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24 bg-[#EAEAEA] text-[#14171A] relative">

      {/* Right Vertical Margin Label */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        EXPERIENCE &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Top Header Pill */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-black/60">
            Work Experience
          </span>
          <div className="w-8 h-[1.5px] bg-black/20" />
          <span className="w-5 h-5 rounded-full border border-black/30 flex items-center justify-center text-[10px] font-mono font-bold text-black/60">&gt;</span>
        </div>

        {/* Section Headline */}
        <BlurReveal>
          <div className="mb-8 sm:mb-12">
            <span className="text-3xl sm:text-4xl font-serif font-black text-[#EAA827] leading-none select-none inline-block mr-1">
              &ldquo;
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl poppins-black tracking-tight text-[#14171A] inline-block">
              <LetterPopText text="WORK" />{' '}
              <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-xl bg-[#EAA827] text-black text-xl sm:text-3xl lg:text-4xl poppins-black inline-block align-middle shadow-sm mx-1">
                <LetterPopText text="EXPERIENCE" baseDelay={120} />
              </span>
              <span className="text-[#EAA827]">.</span>
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm font-sans font-medium text-black/70 max-w-2xl leading-relaxed">
              Engineering internships spanning signal processing, deep learning vision models, and embedded IoT architectures. Click any card to inspect full project details.
            </p>
          </div>
        </BlurReveal>

        {/* ================= PHONE / MOBILE VIEW: INTERACTIVE TAP-TO-EXPAND LIST ================= */}
        <div className="block md:hidden rounded-2xl bg-white/90 border border-black/15 shadow-sm divide-y divide-black/10 overflow-hidden mb-6">
          {experiences.map((item, idx) => (
            <BlurReveal key={item.id} delay={idx * 70}>
              <div
                onClick={() => setSelectedExp(item)}
                className="p-4 flex flex-col gap-2.5 cursor-pointer active:bg-slate-50 transition-colors"
              >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 border border-black/10 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={item.logo}
                      alt={item.shortOrg}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#14171A] truncate leading-tight">
                      {item.role}
                    </h4>
                    <p className="text-[11px] font-mono text-black/60 truncate">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-full ${item.badgeBg} ${item.badgeText} shadow-xs shrink-0`}>
                  {item.duration}
                </span>
              </div>

              {/* Project preview and prompt */}
              <div className="pl-11 flex items-center justify-between text-[11px]">
                <span className="font-mono font-semibold text-[#EAA827] truncate">
                  {item.project}
                </span>
                <span className="text-[10px] font-mono font-bold text-black/40 flex items-center shrink-0">
                  Details <ChevronRight className="w-3 h-3 ml-0.5" />
                </span>
              </div>
            </div>
            </BlurReveal>
          ))}
        </div>

        {/* ================= DESKTOP VIEW: 3-CARD EDITORIAL GRID (CLICKABLE) ================= */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {experiences.map((item, idx) => (
            <BlurReveal key={item.id} delay={idx * 90} className="h-full">
              <div
                onClick={() => setSelectedExp(item)}
                className="h-full rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ease-out cursor-pointer group bg-white/90 border border-black/15 shadow-sm hover:shadow-lg hover:border-black hover:-translate-y-1 hover:scale-[1.03]"
              >
              <div>
                {/* Top Row: Organization Logo + Company Name & Domain (Moved next to Logo as annotated) */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-black/10 p-1.5 flex items-center justify-center shadow-inner overflow-hidden shrink-0">
                    <img
                      src={item.logo}
                      alt={item.shortOrg}
                      className="w-full h-full object-contain filter drop-shadow-xs"
                      loading="eager"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs sm:text-sm font-sans font-bold text-black/90 truncate leading-snug">
                      {item.organization}
                    </h4>
                    <span className="block text-[9px] font-mono font-medium uppercase tracking-wider text-black/45 mt-0.5 truncate max-w-full">
                      {item.domain}
                    </span>
                  </div>
                </div>

                {/* Role / Job Title */}
                <h3 className="text-base sm:text-lg poppins-bold text-[#14171A] leading-snug mb-2 group-hover:text-[#EAA827] transition-colors">
                  {item.role}
                </h3>

                {/* Project Title Callout (Redundant "PROJECT" label removed as annotated) */}
                <div className="p-2.5 rounded-xl bg-black/[0.03] border border-black/10 mb-3.5">
                  <span className="text-xs font-bold text-[#14171A] leading-tight block">
                    {item.project}
                  </span>
                </div>

                {/* Summary */}
                <p className="text-xs font-sans text-black/70 leading-relaxed mb-4">
                  {item.summary}
                </p>
              </div>

              {/* Bottom Row: Date on Left & Duration Badge on Right (Moved down as annotated) */}
              <div className="pt-3.5 border-t border-black/10 flex items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-1.5 font-bold text-black/75">
                  <Calendar className="w-3.5 h-3.5 text-[#EAA827]" />
                  <span className="text-[11px]">{item.period}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] sm:text-[11px] font-mono font-black px-2.5 py-0.5 rounded-full ${item.badgeBg} ${item.badgeText} shadow-xs`}>
                    {item.duration}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-black/40 group-hover:text-[#EAA827] transition-colors" />
                </div>
              </div>

            </div>
            </BlurReveal>
          ))}
        </div>

      </div>

      {/* ================= INTERACTIVE EXPERIENCE DETAILS MODAL ================= */}
      {selectedExp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="bg-white dark:bg-[#12151A] rounded-3xl max-w-xl w-full border-2 border-black dark:border-white/20 shadow-2xl p-6 sm:p-7 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedExp(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 border border-black/15 dark:border-white/20 flex items-center justify-center text-black/70 dark:text-white/80 hover:bg-black hover:text-white dark:hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-white/10 border border-black/15 dark:border-white/20 p-2 flex items-center justify-center shrink-0 shadow-inner">
                <img
                  src={selectedExp.logo}
                  alt={selectedExp.shortOrg}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0 pr-6">
                <div className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#EAA827] bg-[#EAA827]/10 px-2 py-0.5 rounded border border-[#EAA827]/30 mb-1">
                  {selectedExp.domain}
                </div>
                <h3 className="text-lg sm:text-xl poppins-bold text-[#14171A] dark:text-white leading-tight">
                  {selectedExp.role}
                </h3>
                <p className="text-xs sm:text-sm font-sans font-bold text-black/75 dark:text-white/70">
                  {selectedExp.organization}
                </p>
              </div>
            </div>

            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-mono mb-5">
              <div className="flex items-center gap-1.5 text-black/80 dark:text-white/80 font-bold">
                <Clock className="w-3.5 h-3.5 text-[#EAA827] shrink-0" strokeWidth={1.75} />
                <span>{selectedExp.period}</span>
              </div>
              <div className="flex items-center gap-1.5 text-black/60 dark:text-white/60">
                <Building2 className="w-3.5 h-3.5 text-[#EAA827] shrink-0" strokeWidth={1.75} />
                <span>{selectedExp.type}</span>
              </div>
              <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-full ${selectedExp.badgeBg} ${selectedExp.badgeText} ml-auto`}>
                {selectedExp.duration}
              </span>
            </div>

            {/* Project Callout */}
            <div className="p-3.5 rounded-2xl bg-[#EAA827]/10 border border-[#EAA827]/40 mb-5">
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-black/60 dark:text-white/60 mb-0.5">
                Assigned Project
              </span>
              <h4 className="text-sm sm:text-base font-bold text-[#14171A] dark:text-white">
                {selectedExp.project}
              </h4>
            </div>

            {/* Key Contributions & Highlights */}
            <div className="mb-5">
              <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-black/80 dark:text-white/90 mb-2.5 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#EAA827] shrink-0" strokeWidth={1.75} />
                <span>Key Contributions &amp; Responsibilities</span>
              </h5>
              <ul className="space-y-2">
                {selectedExp.highlights.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] font-sans text-black/85 dark:text-white/90 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EAA827] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div>
              <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-black/80 dark:text-white/90 mb-2.5 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#EAA827] shrink-0" strokeWidth={1.75} />
                <span>Technologies &amp; Tools</span>
              </h5>
              <div className="flex flex-wrap gap-2">
                {selectedExp.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs font-mono font-semibold text-[#14171A] dark:text-white bg-black/[0.04] dark:bg-white/10 px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/20 shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Dismiss Button */}
            <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex justify-end">
              <button
                onClick={() => setSelectedExp(null)}
                className="px-4 py-2 text-xs font-mono font-bold bg-[#14171A] dark:bg-white text-white dark:text-[#14171A] rounded-xl hover:bg-[#EAA827] dark:hover:bg-[#EAA827] dark:hover:text-black transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
