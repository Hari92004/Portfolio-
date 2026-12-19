import React from 'react';
import { 
  Code2, 
  Cpu, 
  Database, 
  Terminal, 
  Layers, 
  Workflow, 
  Sparkles, 
  Radio, 
  Bot, 
  Braces, 
  Wrench,
  Globe,
  Zap
} from 'lucide-react';
import BlurReveal from './BlurReveal';
import LetterPopText from './LetterPopText';

export default function SkillsSection() {
  const stackCategories = [
    {
      num: '01',
      title: 'Language',
      skills: [
        { name: 'TypeScript', icon: 'ts' },
        { name: 'JavaScript', icon: 'js' },
        { name: 'Python', icon: 'py' },
        { name: 'C++', icon: 'cpp' },
        { name: 'SQL', icon: 'sql' },
      ],
    },
    {
      num: '02',
      title: 'Frontend',
      skills: [
        { name: 'React 19', icon: 'react' },
        { name: 'Next.js', icon: 'next' },
        { name: 'Tailwind CSS', icon: 'tailwind' },
        { name: 'Vite', icon: 'vite' },
        { name: 'HTML5 / CSS3', icon: 'html' },
        { name: 'REST APIs', icon: 'api' },
      ],
    },
    {
      num: '03',
      title: 'Backend & Database',
      skills: [
        { name: 'Node.js', icon: 'node' },
        { name: 'FastAPI', icon: 'fastapi' },
        { name: 'PostgreSQL', icon: 'postgres' },
        { name: 'MongoDB', icon: 'mongo' },
        { name: 'Redis', icon: 'redis' },
      ],
    },
    {
      num: '04',
      title: 'AI & Machine Learning',
      skills: [
        { name: 'PyTorch', icon: 'pytorch' },
        { name: 'OpenCV', icon: 'opencv' },
        { name: 'BLIP', icon: 'ai' },
        { name: 'CLIP', icon: 'ai' },
        { name: 'CNNs', icon: 'ai' },
        { name: 'Scikit-Learn', icon: 'scikit' },
        { name: 'NumPy', icon: 'numpy' },
        { name: 'Pandas', icon: 'pandas' },
      ],
    },
    {
      num: '05',
      title: 'Hardware & IoT',
      skills: [
        { name: 'ESP32', icon: 'chip' },
        { name: 'Arduino', icon: 'arduino' },
        { name: 'Blynk', icon: 'blynk' },
        { name: 'Sensor Fusion', icon: 'sensor' },
        { name: 'I2C / SPI', icon: 'io' },
        { name: 'Telemetry', icon: 'radio' },
      ],
    },
    {
      num: '06',
      title: 'Workflow & Tools',
      skills: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'Docker', icon: 'docker' },
        { name: 'VS Code', icon: 'vscode' },
        { name: 'MATLAB', icon: 'matlab' },
        { name: 'Simulink', icon: 'simulink' },
        { name: 'Postman', icon: 'postman' },
      ],
    },
  ];

  // Render authentic icon for each tech pill
  const renderIcon = (type) => {
    switch (type) {
      case 'ts':
        return (
          <span className="w-3.5 h-3.5 rounded-xs bg-[#3178C6] text-[8px] font-mono font-black text-white flex items-center justify-center leading-none">
            TS
          </span>
        );
      case 'js':
        return (
          <span className="w-3.5 h-3.5 rounded-xs bg-[#F7DF1E] text-[8px] font-mono font-black text-black flex items-center justify-center leading-none">
            JS
          </span>
        );
      case 'py':
        return (
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2c-3.1 0-5 1.5-5 3.5V8h5v1H5C3 9 1 10.9 1 14c0 3.3 2.1 5 5 5h1v-2.5c0-1.7 1.3-3 3-3h5c1.4 0 2.5-1.1 2.5-2.5V7c0-2.8-2.2-5-5.5-5zm-2 2.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4 7.5c-1.4 0-2.5 1.1-2.5 2.5v4c0 2.8 2.2 5 5.5 5 3.1 0 5-1.5 5-3.5V16h-5v-1h7c2 0 4-1.9 4-5 0-3.3-2.1-5-5-5h-1v2.5c0 1.7-1.3 3-3 3h-5zm2 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill="#3776AB" />
          </svg>
        );
      case 'cpp':
        return (
          <span className="w-3.5 h-3.5 rounded-xs bg-[#00599C] text-[7px] font-mono font-black text-white flex items-center justify-center leading-none">
            C++
          </span>
        );
      case 'sql':
      case 'postgres':
        return <Database className="w-3.5 h-3.5 text-[#336791]" />;
      case 'react':
        return (
          <svg className="w-3.5 h-3.5 text-[#61DAFB] animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(0 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
          </svg>
        );
      case 'next':
        return (
          <span className="w-3.5 h-3.5 rounded-full bg-[#14171A] text-white text-[8px] font-black flex items-center justify-center leading-none">
            N
          </span>
        );
      case 'tailwind':
        return (
          <svg className="w-3.5 h-3.5 text-[#06B6D4]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z" />
          </svg>
        );
      case 'vite':
        return <Sparkles className="w-3.5 h-3.5 text-[#BD34FE]" />;
      case 'html':
        return <Globe className="w-3.5 h-3.5 text-[#E34F26]" />;
      case 'api':
        return <Workflow className="w-3.5 h-3.5 text-[#EAA827]" />;
      case 'node':
        return (
          <svg className="w-3.5 h-3.5 text-[#339933]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.8 8.5v7l7.2 4.3 7.2-4.3v-7L12 4.3z" />
          </svg>
        );
      case 'fastapi':
        return (
          <span className="w-3.5 h-3.5 rounded-full bg-[#059669] text-white flex items-center justify-center">
            <Zap className="w-2.5 h-2.5 fill-current" />
          </span>
        );
      case 'mongo':
        return <Layers className="w-3.5 h-3.5 text-[#47A248]" />;
      case 'redis':
        return <Database className="w-3.5 h-3.5 text-[#DC382D]" />;
      case 'pytorch':
        return (
          <svg className="w-3.5 h-3.5 text-[#EE4C2C]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.5 2a9 9 0 0 0-4.6 1.3L11 5.4a6.5 6.5 0 1 1-6.5 6.5c0-1.7.7-3.3 1.8-4.5L4.2 5.3A9 9 0 1 0 13.5 2z" />
          </svg>
        );
      case 'opencv':
        return <Bot className="w-3.5 h-3.5 text-[#5C3EE8]" />;
      case 'ai':
      case 'scikit':
      case 'numpy':
      case 'pandas':
        return <Braces className="w-3.5 h-3.5 text-[#F89939]" />;
      case 'rpi':
        return (
          <span className="w-3.5 h-3.5 rounded-xs bg-[#C51A4A] text-white text-[7px] font-bold flex items-center justify-center">
            π
          </span>
        );
      case 'chip':
        return <Cpu className="w-3.5 h-3.5 text-[#EAA827]" />;
      case 'arduino':
        return (
          <span className="w-3.5 h-3.5 rounded-full bg-[#00979D] text-white text-[8px] font-bold flex items-center justify-center">
            ∞
          </span>
        );
      case 'blynk':
        return (
          <span className="w-2.5 h-2.5 rounded-full bg-[#24C48E] animate-pulse" />
        );
      case 'sensor':
      case 'io':
      case 'radio':
        return <Radio className="w-3.5 h-3.5 text-[#D35400]" />;
      case 'git':
        return <Workflow className="w-3.5 h-3.5 text-[#F05032]" />;
      case 'github':
        return (
          <svg className="w-3.5 h-3.5 text-[#14171A]" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        );
      case 'docker':
        return (
          <svg className="w-3.5 h-3.5 text-[#2496ED]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m21.75 1.547a4.928 4.928 0 00-2.514-.664c-.08-.005-.16-.01-.24-.01-.37 0-.726.046-1.07.135-.297.078-.58.19-.844.333a4.01 4.01 0 00-.638.438.356.356 0 01-.482-.015c-.99-.958-2.316-1.503-3.754-1.503H.624a.624.624 0 00-.624.625v4.542c0 2.22 1.34 4.148 3.327 4.966 1.83.754 4.025.96 6.368.608 3.528-.528 6.57-2.613 8.358-5.72.193.04.39.06.59.06.91 0 1.774-.32 2.457-.887.41-.34.733-.767.95-1.246.04-.09.007-.197-.075-.245" />
          </svg>
        );
      case 'vscode':
        return <Code2 className="w-3.5 h-3.5 text-[#007ACC]" />;
      case 'matlab':
        return (
          <img
            src="/assets/skills/matlab-logo.png"
            alt="MATLAB"
            className="w-3.5 h-3.5 object-contain"
            loading="eager"
          />
        );
      case 'simulink':
        return (
          <img
            src="/assets/skills/simulink-logo.png"
            alt="Simulink"
            className="w-3.5 h-3.5 object-contain"
            loading="eager"
          />
        );
      case 'postman':
        return (
          <svg className="w-3.5 h-3.5 text-[#FF6C37]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.45a.84.84 0 0 0 .26.54l3.15 2.62a.845.845 0 0 0 1.09-.01l1.45-1.32a.84.84 0 0 0 .04-1.18l-3.23-3.61a.84.84 0 0 0-.67-.29z" />
          </svg>
        );
      case 'linux':
        return <Terminal className="w-3.5 h-3.5 text-[#EAA827]" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-[#EAA827]" />;
    }
  };

  return (
    <section id="skills" className="py-14 sm:py-20 lg:py-24 bg-[#EAEAEA] text-[#14171A] relative">
      
      {/* Right Vertical Margin Label */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        EXPERTISE &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Top Header Pill */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-black/60">
            Skills
          </span>
          <div className="w-8 h-[1.5px] bg-black/20" />
          <span className="w-5 h-5 rounded-full border border-black/30 flex items-center justify-center text-[10px] font-mono font-bold text-black/60">&gt;</span>
        </div>

        {/* Section Headline */}
        <BlurReveal>
          <div className="mb-8 sm:mb-10">
            <span className="text-3xl sm:text-4xl font-serif font-black text-[#EAA827] leading-none select-none inline-block mr-1">
              &ldquo;
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl poppins-black tracking-tight text-[#14171A] inline-block">
              <LetterPopText text="TECHNICAL" />{' '}
              <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-xl bg-[#EAA827] text-black text-xl sm:text-3xl lg:text-4xl poppins-black inline-block align-middle shadow-sm mx-1">
                <LetterPopText text="SKILLS" baseDelay={180} />
              </span>
              <span className="text-[#EAA827]">.</span>
            </h2>
          </div>
        </BlurReveal>

        {/* ================= ROW-BY-ROW STACK TABLE (SEAMLESS CANVAS) ================= */}
        <div className="divide-y divide-black/15 border-y border-black/15">
          {stackCategories.map((row, idx) => (
            <div
              key={idx}
              className="py-3.5 sm:py-4 flex flex-col md:flex-row md:items-center gap-2.5 md:gap-8 group"
            >
              {/* Left Column: Number + Category Name */}
              <div className="w-full md:w-56 shrink-0 flex items-center gap-3">
                <span className="font-mono text-xs sm:text-sm font-bold text-black/40">
                  {row.num}
                </span>
                <span className="font-sans font-bold text-sm sm:text-base text-[#14171A] group-hover:text-[#EAA827] transition-colors">
                  {row.title}
                </span>
              </div>

              {/* Right Column: Pill Badges */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5 items-center flex-1">
                {row.skills.map((skill, sIdx) => (
                  <BlurReveal key={sIdx} delay={sIdx * 65}>
                    <div
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/15 hover:border-black text-xs sm:text-[13px] font-semibold text-[#14171A] transition-all duration-200 cursor-default shadow-2xs group/pill hover:-translate-y-0.5 hover:shadow-xs"
                    >
                      <span className="shrink-0 flex items-center justify-center">
                        {renderIcon(skill.icon)}
                      </span>
                      <span className="truncate">{skill.name}</span>
                    </div>
                  </BlurReveal>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
