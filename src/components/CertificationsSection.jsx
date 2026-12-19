import React from 'react';
import { Award, Calendar } from 'lucide-react';
import BlurReveal from './BlurReveal';
import LetterPopText from './LetterPopText';

export default function CertificationsSection() {
  const certificationList = [
    {
      degree: 'Research Internship',
      institution: 'DRDO',
      field: 'Defence & Robotics',
      shortLine: 'DRDO – Internship Certificate',
      period: '2026',
      badge: 'Research Intern',
      badgeBg: 'bg-[#EAA827]',
      badgeText: 'text-black',
      tag: 'Defence Systems & Robotics',
      logo: '/assets/certifications/drdo-logo.png',
      featured: true,
    },
    {
      degree: 'Quantum Hackathon',
      institution: 'IBM Quantum / Qiskit',
      field: 'Quantum Computing',
      shortLine: 'Qiskit Fall Fest – Quantum & Poster',
      period: '2026',
      badge: 'Poster & Hackathon',
      badgeBg: 'bg-[#EAA827]',
      badgeText: 'text-black',
      tag: 'Quantum Circuit Algorithms',
      logo: '/assets/certifications/qiskit-logo.png',
      featured: true,
    },
    {
      degree: 'AI/ML Internship',
      institution: 'UptoSkill',
      field: 'Artificial Intelligence',
      shortLine: 'UptoSkill – AI/ML Internship',
      period: '2025',
      badge: 'AI/ML Intern',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      tag: 'Deep Learning & PyTorch',
      logo: '/assets/certifications/uptoskill-logo.png',
      featured: false,
    },
    {
      degree: 'IoT Internship',
      institution: 'LearnCorp',
      field: 'IoT & Embedded Systems',
      shortLine: 'LearnCorp – IoT Internship',
      period: '2025',
      badge: 'IoT Intern',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      tag: 'ESP32 Firmware & Telemetry',
      logo: '/assets/certifications/learncorp-logo.png',
      featured: false,
    },
    {
      degree: 'National Hackathon',
      institution: 'ABTalk',
      field: 'Competitive Engineering',
      shortLine: 'ABTalk – Hackathon Certificate',
      period: '2026',
      badge: 'Hackathon',
      badgeBg: 'bg-[#14171A]',
      badgeText: 'text-white',
      tag: 'Rapid Prototyping',
      logo: '/assets/certifications/abtalk-logo.png',
      featured: false,
    },
  ];

  return (
    <section id="certifications" className="py-14 sm:py-20 lg:py-24 bg-[#EAEAEA] text-[#14171A] relative scroll-mt-6 sm:scroll-mt-10">

      {/* Right Vertical Margin Label */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        CREDENTIALS &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Top Header Pill */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-black/60">
            Certifications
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
              <LetterPopText text="INTERNSHIPS &" />{' '}
              <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-xl bg-[#EAA827] text-black text-xl sm:text-3xl lg:text-4xl poppins-black inline-block align-middle shadow-sm mx-1">
                <LetterPopText text="CERTIFICATIONS" baseDelay={180} />
              </span>
              <span className="text-[#EAA827]">.</span>
            </h2>
          </div>
        </BlurReveal>

        {/* ================= PHONE / MOBILE VIEW: COMPACT ONE-LINE TEXT LIST ================= */}
        <div className="block md:hidden rounded-2xl bg-white border border-black/15 shadow-sm divide-y divide-black/10 overflow-hidden">
          {certificationList.map((item, index) => (
            <BlurReveal key={index} delay={index * 60}>
              <div
                className="px-3.5 py-3 flex items-center justify-between gap-3"
              >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                {/* Organization Logo on Left */}
                <div className="w-7 h-7 rounded-lg bg-slate-50 border border-black/10 p-1 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src={item.logo}
                    alt={item.institution}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-xs font-bold text-[#14171A] truncate">
                  {item.shortLine}
                </span>
              </div>

              {/* Year on Right Side */}
              <span className="text-[11px] font-mono font-bold text-[#EAA827] bg-[#EAA827]/15 border border-[#EAA827]/30 px-2 py-0.5 rounded-md shrink-0">
                {item.period}
              </span>
            </div>
            </BlurReveal>
          ))}
        </div>

        {/* ================= DESKTOP VIEW: SINGLE ROW 5-CARD GRID WITH OFFICIAL LOGOS ================= */}
        <div className="hidden md:grid md:grid-cols-5 gap-3.5 sm:gap-4">
          {certificationList.map((item, index) => (
            <BlurReveal key={index} delay={index * 90} className="h-full">
              <div
                className="h-full rounded-2xl p-4 sm:p-4 min-h-[250px] sm:min-h-[265px] flex flex-col justify-between transition-all duration-300 ease-out bg-white/90 border border-black/15 shadow-sm hover:shadow-lg hover:border-black hover:-translate-y-1 hover:scale-[1.03]"
              >
              <div>
                {/* Top Row: Official Organization Logo */}
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-black/10 p-1.5 flex items-center justify-center shadow-inner overflow-hidden">
                    <img
                      src={item.logo}
                      alt={item.institution}
                      className="w-full h-full object-contain filter drop-shadow-xs"
                      loading="eager"
                    />
                  </div>
                </div>

                {/* Title / Certificate */}
                <h5 className="text-xs sm:text-[13px] poppins-bold text-[#14171A] leading-snug mb-1 line-clamp-2">
                  {item.degree}
                </h5>

                {/* Institution / Organization */}
                <p className="text-[11px] font-sans font-semibold text-black/75 leading-tight mb-0.5">
                  {item.institution}
                </p>

                {/* Field / Domain */}
                <p className="text-[10px] font-sans text-black/50 mb-2">
                  {item.field}
                </p>

                {/* Topic Tag */}
                <div className="text-[9px] font-mono text-black/60 bg-black/[0.03] px-1.5 py-0.5 rounded border border-black/5 w-fit truncate max-w-full">
                  {item.tag}
                </div>
              </div>

              {/* Bottom Row: Year on Left & Verified Icon on Right */}
              <div className="pt-3 mt-3 border-t border-black/10 flex items-center justify-between gap-1">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-black/75">
                  <Calendar className="w-3.5 h-3.5 text-[#EAA827]" />
                  <span>{item.period}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-black/60">
                  <Award className="w-3.5 h-3.5 text-[#EAA827]" />
                  <span>Verified</span>
                </div>
              </div>

            </div>
            </BlurReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
