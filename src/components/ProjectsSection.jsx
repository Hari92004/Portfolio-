import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectsSection() {
  const projects = [
    {
      id: 'project-aiml',
      title: 'AI/ML Projects',
      category: 'AI / Machine Learning',
      affiliation: 'Computer Vision',
      image: '/assets/projects/ai-vision.png',
      tags: ['PyTorch', 'OpenCV', 'Python', 'CNN', 'NumPy'],
      github: 'https://github.com/Hari92004',
      featured: true,
    },
    {
      id: 'project-fullstack',
      title: 'Full-Stack Projects',
      category: 'Full-Stack Development',
      affiliation: 'Production Web',
      image: '/assets/projects/web-portal.png',
      tags: ['React 19', 'Tailwind CSS', 'JavaScript', 'Vite', 'REST'],
      github: 'https://github.com/Hari92004',
      featured: false,
    },
    {
      id: 'project-iot',
      title: 'IoT & Embedded Projects',
      category: 'IoT & Firmware',
      affiliation: 'Hardware Engineering',
      image: '/assets/projects/iot-esp32.png',
      tags: ['ESP32', 'Arduino C++', 'MQTT', 'I2C/SPI', 'IoT'],
      github: 'https://github.com/Hari92004',
      featured: false,
    },
    {
      id: 'project-robotics',
      title: 'Robotics Projects',
      category: 'Embedded & Robotics',
      affiliation: 'Autonomous Robotics',
      image: '/assets/projects/robotics.png',
      tags: ['Raspberry Pi', 'C++', 'ESP32', 'Telemetry', 'Sensor Fusion'],
      github: 'https://github.com/Hari92004',
      featured: true,
    }
  ];

  return (
    <section id="projects" className="py-24 bg-[#EAEAEA] text-[#14171A] relative scroll-mt-6 sm:scroll-mt-10">

      {/* Editorial Right Vertical Running Text Margin */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        SELECTED WORKS &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EAA827] text-black text-xs font-mono font-bold uppercase tracking-wider mb-3 shadow-sm">
            <span>PORTFOLIO WORK</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-4xl sm:text-5xl font-serif font-black text-[#EAA827] leading-none select-none">
              &ldquo;
            </span>
            <h2 className="text-4xl sm:text-5xl poppins-black tracking-tight text-[#14171A]">
              FEATURED PROJECTS<span className="text-[#EAA827]">.</span>
            </h2>
          </div>

          <p className="mt-3 text-black/70 max-w-2xl text-sm sm:text-base poppins-medium leading-relaxed">
            Production-ready software and hardware architectures built across AI, web frameworks, and autonomous robotics.
          </p>
        </div>

        {/* 2D Editorial Clean Cards Row (Calibrated Height, Single Line Layout, Scrollbar-Free Smooth Snap) */}
        <div className="flex lg:grid lg:grid-cols-4 gap-5 sm:gap-6 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory scroll-smooth no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {projects.map((project, idx) => (
            <div
              key={idx}
              id={project.id}
              className="w-[280px] sm:w-[320px] lg:w-auto shrink-0 lg:shrink snap-center rounded-2xl sm:rounded-3xl bg-white border border-black/10 overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 scroll-mt-28"
            >
              <div>
                {/* Visual Project Preview Image Banner (Slightly Increased Balanced Height) */}
                <div className="relative w-full h-40 sm:h-44 bg-slate-100 overflow-hidden border-b border-black/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                    loading="eager"
                  />

                  {/* GitHub Link Top Right */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md border border-black/15 flex items-center justify-center text-[#14171A] hover:bg-[#EAA827] hover:border-[#EAA827] transition-all shadow-sm"
                    aria-label="View on GitHub"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Clean Project Title (Comfortable Typography & Spacing) */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-black font-display text-[#14171A] group-hover:text-[#d6961c] transition-colors leading-snug line-clamp-2">
                    {project.title}
                  </h3>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
