import React, { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Globe, ExternalLink, QrCode, GraduationCap, Calendar } from 'lucide-react';
import BlurReveal from './BlurReveal';
import LetterPopText from './LetterPopText';

export default function AboutSection() {
  const charRef = useRef(null);
  const [charMotion, setCharMotion] = useState({ p: 0, dir: 0 });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = null;
    const updateScroll = () => {
      const el = charRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const enterStart = vh * 0.95;
        const enterEnd = vh * 0.45;
        const exitStart = vh * 0.1;
        const exitEnd = -rect.height * 0.85;

        if (rect.top > enterEnd) {
          const p = Math.min(Math.max((rect.top - enterEnd) / (enterStart - enterEnd), 0), 1);
          setCharMotion({ p, dir: 1 });
        } else if (rect.top < exitStart) {
          const p = Math.min(Math.max((exitStart - rect.top) / (exitStart - exitEnd), 0), 1);
          setCharMotion({ p, dir: -1 });
        } else {
          setCharMotion({ p: 0, dir: 0 });
        }
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);
  const educationList = [
    {
      degree: 'B.Tech in CSE',
      institution: 'Govt. College of Engg, Kalahandi',
      location: 'Bhawanipatna, Kalahandi',
      period: '2023 - 2027',
      score: '8.2 CGPA',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      subjects: 'Computer Science & Engineering',
      logo: '/assets/education/gcek-logo.png',
      current: true,
    },
    {
      degree: 'Higher Secondary',
      institution: 'Ravenshaw HSS, Cuttack',
      location: 'Cuttack, Odisha',
      period: '2020 - 2022',
      score: '69.17%',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      subjects: 'Math, Science, Electronics',
      logo: '/assets/education/ravenshaw-logo.png',
      current: false,
    },
    {
      degree: 'Matriculation',
      institution: 'Madhusudan High School, Motu',
      location: 'Malkangiri, Odisha',
      period: '2020',
      score: '64.67%',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      subjects: 'Math, Science, Social Studies',
      logo: '/assets/education/odisha-govt-logo.png',
      current: false,
    },
  ];

  return (
    <section id="about" className="pt-6 sm:pt-8 lg:pt-10 pb-16 sm:pb-20 bg-[#EAEAEA] text-[#14171A] relative scroll-mt-6 sm:scroll-mt-10">

      {/* Right Vertical Label */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        ABOUT &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Top Header Pill */}
        <div className="flex items-center gap-2 mb-5 sm:mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-black/60">
            About
          </span>
          <div className="w-8 h-[1.5px] bg-black/20" />
          <span className="w-5 h-5 rounded-full border border-black/30 flex items-center justify-center text-[10px] font-mono font-bold text-black/60">&gt;</span>
        </div>

        {/* 2-Column Grid Layout (Exact Reference Alignment) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* ================= LEFT COLUMN: CHARACTER & CONNECT CARD ================= */}
          <div className="md:col-span-5 flex flex-col items-center sm:items-start space-y-4 sm:space-y-5 order-2 md:order-1">

            {/* Visual Character Container (Enlarged slightly as annotated) */}
            <div ref={charRef} className="hidden md:flex relative w-full max-w-[335px] aspect-[4/4.5] items-end justify-center">
              {/* Solid Yellow Rounded Arch (Bleeds/anchored) */}
              <div
                style={{
                  transform: `translateY(${charMotion.dir * charMotion.p * 30}px) scale(${1 - charMotion.p * 0.05})`,
                  filter: `blur(${charMotion.p * 4}px)`,
                  opacity: 1 - charMotion.p * 0.75,
                  transition: 'transform 120ms ease-out, filter 120ms ease-out, opacity 120ms ease-out',
                }}
                className="absolute inset-x-2 bottom-0 top-6 rounded-t-full rounded-b-none bg-[#EAA827] shadow-sm pointer-events-none"
              />

              {/* Thin Geometric Ring */}
              <div
                style={{
                  transform: `translateY(${charMotion.dir * charMotion.p * 18}px) scale(${1 - charMotion.p * 0.04})`,
                  opacity: 1 - charMotion.p * 0.7,
                  transition: 'transform 120ms ease-out, opacity 120ms ease-out',
                }}
                className="absolute top-0 left-2 w-52 h-52 rounded-full border-[1.5px] border-black/25 pointer-events-none"
              />

              {/* Character Cutout */}
              <img
                src="/about-character-cutout.png"
                alt="Hari Pangi About"
                style={{
                  transform: `translateY(${charMotion.dir * charMotion.p * 46}px) scale(${1 - charMotion.p * 0.06})`,
                  filter: `blur(${charMotion.p * 5}px)`,
                  opacity: 1 - charMotion.p * 0.8,
                  transition: 'transform 120ms ease-out, filter 120ms ease-out, opacity 120ms ease-out',
                }}
                className="relative z-10 w-full h-auto max-h-full object-contain filter drop-shadow-sm select-none"
                loading="lazy"
              />
            </div>

            {/* "Let's Work Together :" Card (Enlarged with clean padding) */}
            <div className="hidden md:block w-full max-w-[335px] rounded-2xl bg-[#EAA827] p-5 sm:p-6 shadow-sm text-black">
              <h4 className="text-sm font-black font-display tracking-tight mb-3.5 flex items-center justify-between border-b border-black/15 pb-2">
                <span>Let's Work Together :</span>
                <span className="text-xs font-mono font-bold">2026</span>
              </h4>

              <div className="space-y-2.5 text-xs font-mono">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-bold">Email:</span>
                  <span className="truncate">Contact via LinkedIn / GitHub</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-bold">Location:</span>
                  <span>India (Remote &amp; Onsite)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-bold">GitHub:</span>
                  <a href="https://github.com/Hari92004" target="_blank" rel="noreferrer" className="underline font-bold">
                    github.com/Hari92004
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: HELLO BIO, SKILLS & TIMELINE ================= */}
          <div className="md:col-span-7 flex flex-col justify-start order-1 md:order-2">

            {/* " HELLO . Headline in Roboto Condensed */}
            <BlurReveal>
              <div className="mb-3">
                <span className="text-3xl sm:text-4xl font-serif font-black text-[#EAA827] leading-none select-none inline-block mr-1">
                  &ldquo;
                </span>
                <h2
                  style={{ fontFamily: '"Roboto Condensed", sans-serif', fontWeight: 900 }}
                  className="text-4xl sm:text-5xl lg:text-6xl roboto-condensed-black tracking-tight text-[#14171A] inline-block"
                >
                  <LetterPopText text="HELLO" /><span className="text-[#EAA827]">.</span>
                </h2>
              </div>

              {/* Bio Paragraphs */}
              <div className="space-y-2.5 text-sm sm:text-base poppins-medium text-black/80 leading-relaxed mb-6 max-w-xl">
                <p>
                  I'm <strong className="text-black poppins-bold">Hari Pangi</strong>, a Computer Science &amp; Engineering undergraduate specializing in scalable full-stack web applications, machine learning architectures, and autonomous embedded robotics.
                </p>
                <p className="text-black/70 text-xs sm:text-sm poppins-light">
                  I specialize in designing autonomous navigation, telemetry, and control systems. For me, engineering is all about connecting clean algorithms with impactful real-world software and autonomous machines.
                </p>
              </div>
            </BlurReveal>

            {/* Education Detail Grid (Replaces old Working Experience & Duplicate Software Skills) */}
            <div id="education" className="pt-4 sm:pt-5 border-t border-black/10 scroll-mt-24">
              <div className="flex items-center justify-between pb-1.5 mb-3.5 border-b border-black/15">
                <h4 className="text-xs font-mono font-extrabold uppercase tracking-wider text-black flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#EAA827]" />
                  <span>Education Background</span>
                </h4>
                <span className="text-[10px] font-mono font-bold text-black/50">
                  Academic Milestones
                </span>
              </div>

              {/* 3-Card Grid for Desktop / Stacked for Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {educationList.map((item, idx) => (
                  <BlurReveal key={idx} delay={idx * 90} className="h-full">
                    <div
                      className="h-full rounded-2xl p-4 sm:p-5 min-h-[250px] sm:min-h-[265px] flex flex-col justify-between transition-all duration-300 ease-out bg-white/90 border border-black/15 shadow-sm hover:shadow-lg hover:border-black hover:-translate-y-1 hover:scale-[1.03]"
                    >
                    <div className="flex-1 flex flex-col">
                      {/* Top Row: College / School Logo + Status */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-black/10 p-1.5 flex items-center justify-center shadow-inner overflow-hidden">
                          <img
                            src={item.logo}
                            alt={item.institution}
                            className="w-full h-full object-contain filter drop-shadow-xs"
                            loading="eager"
                          />
                        </div>
                        <span className="text-[10px] font-mono font-medium text-black/40 uppercase tracking-wider">
                          {item.current ? 'Current' : 'Completed'}
                        </span>
                      </div>

                      {/* Degree / Examination */}
                      <h5 className="text-sm sm:text-base poppins-bold text-[#14171A] leading-snug mb-1">
                        {item.degree}
                      </h5>

                      {/* Institution */}
                      <p className="text-xs font-sans font-semibold text-black/75 leading-tight mb-0.5">
                        {item.institution}
                      </p>

                      {/* Location */}
                      <p className="text-[11px] font-sans text-black/50 mb-2">
                        {item.location}
                      </p>

                      {/* Subjects / Specialization Pill */}
                      <div className="mt-auto text-[10px] sm:text-[11px] font-mono text-black/60 bg-black/[0.03] px-2 py-0.5 rounded border border-black/5 w-full">
                        {item.subjects}
                      </div>
                    </div>

                    {/* Bottom Row: Year on Left & Score Badge on Right (Annotated Position) */}
                    <div className="pt-3 mt-3 border-t border-black/10 flex items-center justify-between gap-1.5 min-w-0">
                      <div className="flex items-center gap-1 sm:gap-1.5 text-[11px] font-mono font-bold text-black/75 whitespace-nowrap shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-[#EAA827] shrink-0" />
                        <span>{item.period}</span>
                      </div>
                      <span className={`text-[10px] sm:text-[11px] font-mono font-black px-2 sm:px-2.5 py-0.5 rounded-full ${item.badgeBg} ${item.badgeText} shadow-sm whitespace-nowrap shrink-0 leading-tight`}>
                        {item.score}
                      </span>
                    </div>

                  </div>
                  </BlurReveal>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
