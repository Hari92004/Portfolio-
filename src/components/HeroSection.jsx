import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal, ChevronRight, Cpu, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon, FacebookIcon } from './SocialIcons';
import ParticleBanner from './ParticleBanner';

const roles = [
  "AI & ML Engineer",
  "Web Developer",
  "Full Stack Developer",
  "Embedded Systems & Robotics"
];

const bannerImages = [
  "/assets/banners/pic1.jpg",
  "/assets/banners/pic2.jpg",
  "/assets/banners/pic3.jpg",
  "/assets/banners/pic4.jpg"
];

// Ensures the 3D flip plays strictly once per full page load/refresh
let hasPlayedProfileFlip = false;

export default function HeroSection({ hasEntered = true }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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
      const y = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(Math.max(y / 480, 0), 1);
      setScrollProgress(progress);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (hasEntered && !hasPlayedProfileFlip) {
      setIsFlipping(true);
    }
  }, [hasEntered]);

  const handleFlipEnd = () => {
    hasPlayedProfileFlip = true;
    setIsFlipping(false);
  };

  useEffect(() => {
    const fullText = roles[roleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, 45);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, 80);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-0 portrait:min-h-0 landscape:md:min-h-[85vh] landscape:lg:min-h-[calc(100vh-52px)] landscape:xl:min-h-[calc(100vh-52px)] flex items-center justify-center pt-0 md:pt-10 lg:pt-10 pb-10 sm:pb-12 md:pb-12 lg:pb-12 bg-[#EAEAEA] text-[#14171A] overflow-hidden">

      {/* Editorial Right Vertical Running Text Margin (From Reference Style) */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        HARI PANGI &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 w-full relative z-10">

        {/* ================= MOBILE PHONE VIEW: LINKEDIN PROFILE CARD (STABLE SCROLL) ================= */}
        <div className="block md:hidden w-full bg-white border-b sm:border border-black/10 rounded-none sm:rounded-3xl shadow-none sm:shadow-lg overflow-hidden mb-0 sm:mb-6 flex flex-col">

          <div>
            {/* 1. Fullscreen Cinematic Particle Banner Transition */}
            <div className="relative w-full h-44 sm:h-48 bg-[#14171A] overflow-hidden">
              <ParticleBanner images={bannerImages} />

              {/* Subtle Gradient Overlay for Avatar & Bar Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#14171A]/70 via-[#14171A]/15 to-black/15 pointer-events-none" />

              {/* Bottom Gold Accent Bar (Behind Avatar) */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#EAA827]" />
            </div>

            {/* 2. Profile Photo (3D One-Time Flip on Page Load) & Information */}
            <div className="px-5 sm:px-6 relative z-20">
              <div className="relative -mt-16 sm:-mt-20 inline-block profile-flip-scene">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full shadow-xl">
                  <div
                    className={`profile-flip-card ${isFlipping ? 'animate-profile-flip-once' : ''}`}
                    onAnimationEnd={handleFlipEnd}
                  >
                    {/* Front Face: Animated Pixel Avatar (Permanent Default) */}
                    <div className="profile-flip-face border-4 border-white bg-[#D2D2DC] flex items-center justify-center">
                      <img
                        src="/pixel-avatar.jpg"
                        alt="Hari Pangi Avatar"
                        className="w-full h-full object-cover [image-rendering:pixelated]"
                      />
                    </div>
                    {/* Back Face: Original Profile Photo (Revealed on 180° Flip) */}
                    <div className="profile-flip-face profile-flip-back border-4 border-white bg-[#14171A] flex items-center justify-center">
                      <img
                        src="/original-profile.jpg"
                        alt="Hari Pangi"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Name & Verification */}
              <div className="mt-3">
                <div className="flex items-center gap-2">
                  <h1
                    style={{ fontFamily: '"Lilita One", sans-serif' }}
                    className="text-2xl sm:text-3xl lilita-one-regular text-[#14171A] tracking-normal leading-tight"
                  >
                    HARI PANGI
                  </h1>
                  <span className="px-2 py-0.5 rounded-md bg-[#EAA827] text-black text-[10px] font-mono font-bold">
                    CSE
                  </span>
                </div>

                {/* 4. Professional Headline */}
                <p className="text-sm font-bold poppins-bold text-[#14171A] mt-1.5 leading-snug">
                  AI &amp; Robotics Engineer
                </p>

                {/* 5. Dynamic Typewriter Box with Stable Height */}
                <div className="mt-3 px-3 py-1.5 rounded-xl bg-[#14171A] text-white text-xs font-mono flex items-center gap-2 shadow-sm w-fit min-h-[36px]">
                  <Terminal className="w-3.5 h-3.5 text-[#EAA827] shrink-0" />
                  <span className="truncate">{'> '}<strong className="text-[#EAA827]">{currentText}</strong></span>
                </div>

                {/* 6. Education & Location Details */}
                <div className="mt-3.5 space-y-1.5 text-xs text-black/70 font-mono">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EAA827] shrink-0" />
                    <span>B.Tech Computer Science &amp; Engineering</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EAA827]/70 shrink-0" />
                    <span>India &bull; Remote &amp; Onsite</span>
                  </p>
                </div>

                {/* 7. Action CTA Button */}
                <div className="mt-6">
                  <a
                    href="#projects"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#EAA827] text-black poppins-bold text-xs uppercase tracking-wider shadow-sm hover:bg-[#d6961c] transition-all"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 8. Quick Connect Links (Stable Bottom Alignment) */}
          <div className="px-5 sm:px-6 pt-5 pb-6 mt-4 border-t border-black/10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-black/50">
              Connect:
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/Hari92004"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:text-black transition-all"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/hari-pangi-2b46aa307/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:text-black transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/335_is?t=Ri-3hKx2EMvo9-X_VchYKA&s=09"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:text-black transition-all"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/h_a_r_i_0_9_"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:text-black transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1Aau8GYu9u/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:text-black transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* ================= DESKTOP VIEW: 2D EDITORIAL POSTER LAYOUT ================= */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* ================= LEFT COLUMN: EDITORIAL TYPOGRAPHY ================= */}
          <div className="md:col-span-7 flex flex-col items-start text-left">

            {/* Top Micro Doodle Icons & Tag */}
            <div className="flex items-center gap-3 mb-4 text-[#14171A]">
              <div className="w-8 h-8 rounded-lg bg-white border border-black/10 flex items-center justify-center shadow-sm">
                <Code2 className="w-4 h-4 text-[#EAA827]" />
              </div>
              <div className="w-8 h-8 rounded-lg bg-white border border-black/10 flex items-center justify-center shadow-sm">
                <Cpu className="w-4 h-4 text-[#14171A]" />
              </div>
              <span className="text-xs font-mono font-bold text-black/60 uppercase tracking-widest ml-1">
                Engineering &bull; AI &bull; Robotics
              </span>
            </div>

            {/* Massive Bold Headline (Exact Reference Graphic Typography) */}
            <div className="relative mb-4">
              {/* Playful Yellow Pill Accent */}
              <div className="inline-block px-3 py-1 mb-2 rounded-full bg-[#EAA827] text-black text-xs font-bold font-mono uppercase tracking-wider shadow-sm">
                AI &amp; Robotics Engineer
              </div>

              {/* Quotation Marks in Gold */}
              <span
                style={{ fontFamily: '"Lilita One", sans-serif' }}
                className="text-4xl sm:text-6xl lilita-one-regular text-[#EAA827] leading-none select-none block -mb-2"
              >
                &ldquo;
              </span>

              {/* Headline in Lilita One (Responsive & Flow-Safe) */}
              <h1
                style={{ fontFamily: '"Lilita One", sans-serif', fontWeight: 400 }}
                className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-8xl lilita-one-regular tracking-normal leading-tight text-[#14171A]"
              >
                HARI PANGI<span className="text-[#EAA827]">.</span>
              </h1>
            </div>

            {/* Dynamic Typewriter Box (Clean Black Pill) */}
            <div className="min-h-[42px] flex items-center mb-4 px-3.5 py-1.5 rounded-xl bg-[#14171A] text-white shadow-md">
              <Terminal className="w-4 h-4 text-[#EAA827] mr-2.5 shrink-0" />
              <span className="text-sm sm:text-base md:text-lg font-mono">
                {'> '}
                <span className="text-[#EAA827] font-bold">
                  {currentText}
                </span>
                <span className="inline-block w-2 h-4 bg-[#EAA827] ml-1.5 animate-pulse align-middle" />
              </span>
            </div>

            {/* Call to Actions (Reference Yellow & White Buttons) */}
            <div className="flex flex-wrap items-center gap-3.5 mb-5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#EAA827] text-black font-extrabold font-mono text-xs uppercase tracking-wider hover:bg-[#d6961c] transition-all shadow-md hover:scale-105"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="px-6 py-2.5 rounded-full bg-white border border-black/25 text-black font-extrabold font-mono text-xs uppercase tracking-wider hover:bg-black hover:text-white transition-all shadow-sm"
              >
                Get in Touch
              </a>
            </div>

            {/* Social Channels (Clean Minimalist Icons) */}
            <div className="flex items-center gap-2.5 pt-3.5 border-t border-black/10 w-full">
              <span className="text-xs uppercase tracking-wider text-black/60 font-mono font-bold mr-2">
                Connect:
              </span>
              <a
                href="https://github.com/Hari92004"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-black/15 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-sm"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/hari-pangi-2b46aa307/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-black/15 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-sm"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/335_is?t=Ri-3hKx2EMvo9-X_VchYKA&s=09"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-black/15 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-sm"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/h_a_r_i_0_9_"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-black/15 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-sm"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1Aau8GYu9u/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-black/15 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-sm"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: 2D GRAPHIC POSTER CHARACTER ART ================= */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-64 sm:w-72 md:w-80 lg:w-96 h-[380px] sm:h-[420px] md:h-[450px] lg:h-[480px] flex items-center justify-center">

              {/* 1. Thin Geometric Outline Ring (Signature Reference Element) */}
              <div
                style={{
                  transform: `translateY(${scrollProgress * -22}px) scale(${1 - scrollProgress * 0.04})`,
                  opacity: 1 - scrollProgress * 0.7,
                  transition: 'transform 120ms ease-out, opacity 120ms ease-out',
                }}
                className="absolute top-6 sm:top-8 left-0 w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72 rounded-full border-[1.5px] border-black/35 pointer-events-none"
              />

              {/* 2. Solid Mustard-Yellow Rounded Arch Shape (Behind Character - Flat Baseline Cutoff) */}
              <div
                style={{
                  transform: `translateY(${scrollProgress * -36}px) scale(${1 - scrollProgress * 0.05})`,
                  filter: `blur(${scrollProgress * 4}px)`,
                  opacity: 1 - scrollProgress * 0.75,
                  transition: 'transform 120ms ease-out, filter 120ms ease-out, opacity 120ms ease-out',
                }}
                className="absolute right-2 sm:right-4 md:right-6 lg:right-8 bottom-0 w-56 sm:w-64 md:w-72 lg:w-80 h-72 sm:h-80 md:h-[350px] lg:h-[385px] rounded-t-full rounded-b-none bg-[#EAA827] shadow-md pointer-events-none"
              />

              {/* 3. The 2D Manga/Anime Character Cutout */}
              <div
                style={{
                  transform: `translateY(${scrollProgress * -56}px) scale(${1 - scrollProgress * 0.06})`,
                  filter: `blur(${scrollProgress * 5}px)`,
                  opacity: 1 - scrollProgress * 0.8,
                  transition: 'transform 120ms ease-out, filter 120ms ease-out, opacity 120ms ease-out',
                }}
                className="relative z-10 w-full h-full flex items-end justify-center"
              >
                <img
                  src="/hari-2d-cutout.png"
                  alt="Hari Pangi 2D Character"
                  className="w-full h-auto max-h-full object-contain filter drop-shadow-md select-none animate-slide-up-on-load"
                  loading="eager"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
