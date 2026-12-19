import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Brain,
  Cpu,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import ContactSection from './ContactSection';
import Footer from './Footer';

export default function ServicesPage({ isDarkMode, onBackToHome, onNavigateLegal }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const services = [
    {
      num: '01',
      title: 'AI / ML & Automation Pipelines',
      tagline: 'Vision Models, Inference APIs & Browser Automation',
      icon: Brain,
      summary:
        'Custom offline and cloud AI workflows combining Vision-Language models (BLIP, CLIP), YOLOv8 object detection, FastAPI inference servers, and Selenium + Headless Chrome data extractors.',
      deliverables: [
        'Trained or configured PyTorch / ONNX inference pipelines',
        'High-performance FastAPI REST endpoints returning clean JSON',
        'Automated Selenium & Headless Chrome scraping scripts',
        'Setup guide and reproducible environment specs',
      ],
      stack: ['Python', 'PyTorch', 'FastAPI', 'YOLOv8', 'Selenium'],
    },
    {
      num: '02',
      title: 'Embedded Systems & IoT Prototyping',
      tagline: 'Microcontroller Firmware, Sensors & Cloud Telemetry',
      icon: Cpu,
      summary:
        'End-to-end hardware and C++ firmware engineering on Arduino Nano, ESP8266, and ESP32 — from optical/environmental sensing and relay safety interlocks to live cloud dashboards.',
      deliverables: [
        'Clean, well-structured Arduino / ESP C++ firmware (.ino)',
        'Hardware pinout, veroboard layout & relay safety interlock logic',
        'Real-time cloud sync with Firebase, ThingSpeak, or SinricPro',
        'Serial diagnostics and failsafe watchdog handling',
      ],
      stack: ['Arduino Nano', 'ESP8266', 'C++', 'Firebase', 'ThingSpeak'],
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Discovery & Scope',
      desc: 'Align on system requirements, hardware/software constraints, deliverables, and timeline before starting.',
    },
    {
      step: '02',
      title: 'Milestone Execution',
      desc: 'Build iteratively in transparent milestones with working demos and clean progress checkpoints.',
    },
    {
      step: '03',
      title: 'Testing & Verification',
      desc: 'Validate edge cases, responsive UI behavior, API reliability, and hardware safety checks.',
    },
    {
      step: '04',
      title: 'Deployment & Handover',
      desc: 'Deliver clean source code, deployment setup, documentation, and full ownership upon completion.',
    },
  ];

  const subtleText = isDarkMode ? 'text-white/60' : 'text-black/60';
  const bodyText = isDarkMode ? 'text-white/80' : 'text-black/75';
  const headingText = isDarkMode ? 'text-white' : 'text-[#14171A]';
  const cardSurface = isDarkMode
    ? 'bg-[#12151A] border-white/15 text-white'
    : 'bg-white/95 border-black/10 text-[#14171A]';

  const scrollToContact = () => {
    const el = document.getElementById('services-contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? 'bg-[#0A0C0F] text-[#F3F4F6]' : 'bg-[#EAEAEA] text-[#14171A]'
      }`}
    >
      {/* Top Sticky Navigation & Breadcrumb Bar */}
      <div
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${
          isDarkMode ? 'bg-[#0A0C0F]/90 border-white/10' : 'bg-[#EAEAEA]/90 border-black/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToHome}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono font-bold hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-xs cursor-pointer group ${
              isDarkMode
                ? 'border-white/15 bg-white/5 text-white'
                : 'border-black/15 bg-white text-[#14171A]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </button>

          <nav aria-label="Breadcrumb" className={`hidden sm:flex items-center gap-1.5 text-xs font-mono ${subtleText}`}>
            <button
              type="button"
              onClick={onBackToHome}
              className="hover:text-[#EAA827] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className={`font-bold ${headingText}`}>Services</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16">
        {/* Hero Header */}
        <div className="mb-10 sm:mb-12">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EAA827] text-black text-xs font-mono font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span>ENGINEERING CAPABILITIES</span>
          </div>

          <h1 className={`text-3xl sm:text-5xl lg:text-6xl poppins-black tracking-tight leading-tight ${headingText}`}>
            SERVICES<span className="text-[#EAA827]">.</span>
          </h1>

          <p className={`mt-3 text-sm sm:text-base max-w-2xl font-sans leading-relaxed ${bodyText}`}>
            Available for freelance engineering, technical consulting, and R&amp;D collaborations across AI/ML pipelines, embedded IoT hardware, full-stack web apps, and signal processing tools.
          </p>
        </div>

        {/* 2x2 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-14">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.num}
                className={`rounded-3xl p-6 sm:p-7 border shadow-sm transition-all duration-300 flex flex-col justify-between hover:border-[#EAA827] hover:shadow-md hover:-translate-y-0.5 ${cardSurface}`}
              >
                <div>
                  {/* Top Row: Icon + Number */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#EAA827] text-black flex items-center justify-center shadow-xs">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <span className={`text-xs font-mono font-bold tracking-widest ${subtleText}`}>
                      {srv.num}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h2 className={`text-lg sm:text-xl font-bold font-display leading-snug ${headingText}`}>
                    {srv.title}
                  </h2>
                  <p className="text-xs font-mono font-semibold text-[#EAA827] mt-1 mb-3">
                    {srv.tagline}
                  </p>

                  {/* Summary */}
                  <p className={`text-xs sm:text-sm font-sans leading-relaxed mb-5 ${bodyText}`}>
                    {srv.summary}
                  </p>

                  {/* Deliverables */}
                  <div className={`pt-4 border-t ${isDarkMode ? 'border-white/10' : 'border-black/10'} mb-5`}>
                    <span className={`block text-[10px] font-mono font-bold uppercase tracking-widest mb-2.5 ${subtleText}`}>
                      Key Deliverables
                    </span>
                    <ul className="space-y-2">
                      {srv.deliverables.map((del, dIdx) => (
                        <li key={dIdx} className={`flex items-start gap-2 text-xs font-sans leading-relaxed ${bodyText}`}>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#EAA827] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer: Tech Stack + Discuss CTA */}
                <div className={`pt-4 border-t ${isDarkMode ? 'border-white/10' : 'border-black/10'} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                  <div className="flex flex-wrap gap-1.5">
                    {srv.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full border ${
                          isDarkMode
                            ? 'bg-white/5 border-white/15 text-white/80'
                            : 'bg-black/[0.03] border-black/10 text-[#14171A]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#EAA827] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* How Engagement Works */}
        <div className={`rounded-3xl p-6 sm:p-8 border shadow-sm ${cardSurface}`}>
          <div className="mb-6">
            <span className="block text-xs font-mono font-extrabold uppercase tracking-widest text-[#EAA827] mb-1.5">
              Workflow
            </span>
            <h2 className={`text-xl sm:text-2xl font-bold font-display ${headingText}`}>
              How Engagement Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {workflowSteps.map((w) => (
              <div
                key={w.step}
                className={`p-4 rounded-2xl border ${
                  isDarkMode ? 'bg-white/[0.03] border-white/10' : 'bg-black/[0.02] border-black/10'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="px-2 py-0.5 rounded-md bg-[#EAA827] text-black text-[10px] font-mono font-black">
                    {w.step}
                  </span>
                  <h3 className={`text-xs sm:text-sm font-bold font-display ${headingText}`}>
                    {w.title}
                  </h3>
                </div>
                <p className={`text-xs font-sans leading-relaxed ${bodyText}`}>
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="services-contact">
        <ContactSection />
      </div>
      <Footer onNavigateLegal={onNavigateLegal} />
    </div>
  );
}
