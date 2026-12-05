import React, { useState, useEffect, useRef } from 'react';

export default function LandingPage({ onEnter }) {
  const [progress, setProgress] = useState(0);
  const [isWarping, setIsWarping] = useState(false);
  const hasTriggeredEnter = useRef(false);

  const triggerEnter = () => {
    if (hasTriggeredEnter.current) return;
    hasTriggeredEnter.current = true;
    setIsWarping(true);
    setTimeout(() => {
      onEnter();
    }, 400);
  };

  // Smooth progress loader (0% to 100% over ~2 seconds)
  useEffect(() => {
    const startTime = Date.now();
    const duration = 2000; // 2 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          triggerEnter();
        }, 200);
      }
    }, 25);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      onClick={triggerEnter}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0E1318] text-white select-none overflow-hidden cursor-pointer transition-all duration-700 ${
        isWarping ? 'opacity-0 scale-105 blur-md pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative z-10 w-full max-w-lg px-6 flex flex-col items-center text-center">
        
        {/* Headline: "I am Hari" in signature Lilita One Font matching main Hero */}
        <h1 
          style={{ fontFamily: '"Lilita One", sans-serif' }}
          className="text-5xl sm:text-7xl md:text-8xl lilita-one-regular tracking-normal text-white whitespace-nowrap drop-shadow-lg select-none"
        >
          <span className="text-[#EAA827] mr-2 font-serif">&ldquo;</span>
          I am <span className="text-[#EAA827]">Hari</span>
        </h1>

        {/* Minimalist Sleek Loader with Same Color Template (#EAA827) */}
        <div className="w-full max-w-xs sm:max-w-sm mt-8 flex flex-col">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-[#EAA827] font-bold tracking-wider">LOADING</span>
            <span className="text-white/80 font-bold">{progress}%</span>
          </div>
          
          {/* Progress Bar Track */}
          <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full bg-[#EAA827] shadow-[0_0_12px_#EAA827] transition-all duration-75 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
