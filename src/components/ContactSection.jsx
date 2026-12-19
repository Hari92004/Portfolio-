import React from 'react';
import { ArrowRight } from 'lucide-react';
import BlurReveal from './BlurReveal';
import LetterPopText from './LetterPopText';

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#EAEAEA] text-[#14171A] relative scroll-mt-6 sm:scroll-mt-10">
      
      {/* Editorial Right Vertical Running Text Margin */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono font-bold tracking-[0.28em] text-black/40 select-none">
        CONTACT &bull; 2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag */}
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-black/60">
            Get In Touch
          </span>
          <div className="w-8 h-[1.5px] bg-black/20" />
          <span className="w-5 h-5 rounded-full border border-black/30 flex items-center justify-center text-[10px] font-mono font-bold text-black/60">&gt;</span>
        </div>

        {/* Card Box matching the screenshot reference */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-black/15 shadow-sm p-6 sm:p-10 lg:p-12 transition-all">
          <BlurReveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl poppins-black tracking-tight text-[#14171A] mb-6">
              <LetterPopText text="Contact" /><span className="text-[#EAA827]">.</span>
            </h2>

            <div className="space-y-4 max-w-4xl text-sm sm:text-base poppins-medium text-black/75 leading-relaxed">
              <p>
                I&rsquo;m always open to discussing new opportunities, freelance projects, architectural consultations, or just exchanging thoughts about modern software engineering and emerging technologies.
              </p>
              <p>
                Feel free to reach out directly at{' '}
                <a 
                  href="mailto:haripangi335@gmail.com" 
                  className="underline underline-offset-4 decoration-[#EAA827] decoration-2 font-bold text-[#14171A] hover:text-[#EAA827] transition-colors"
                >
                  haripangi335@gmail.com
                </a>{' '}
                or connect with me on{' '}
                <a 
                  href="https://www.linkedin.com/in/hari-pangi-2b46aa307/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="underline underline-offset-4 decoration-[#EAA827] decoration-2 font-bold text-[#14171A] hover:text-[#EAA827] transition-colors"
                >
                  LinkedIn
                </a>
                ,{' '}
                <a 
                  href="https://x.com/335_is?t=Ri-3hKx2EMvo9-X_VchYKA&s=09" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="underline underline-offset-4 decoration-[#EAA827] decoration-2 font-bold text-[#14171A] hover:text-[#EAA827] transition-colors"
                >
                  Twitter
                </a>
                , or{' '}
                <a 
                  href="https://github.com/Hari92004" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="underline underline-offset-4 decoration-[#EAA827] decoration-2 font-bold text-[#14171A] hover:text-[#EAA827] transition-colors"
                >
                  GitHub
                </a>
                . Whether you have an idea to build, a challenge to solve, or want to schedule a quick 1-on-1 meet, I&rsquo;ll get back to you as soon as possible.
              </p>
            </div>
          </BlurReveal>

          {/* Action Button on bottom-right */}
          <div className="mt-8 sm:mt-10 flex justify-end">
            <a
              href="mailto:haripangi335@gmail.com?subject=1-on-1%20Meeting%20Request%20-%20Hari%20Pangi&body=Hi%20Hari,%0D%0A%0D%0AI'd%20like%20to%20connect%20with%20you%20regarding..."
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14171A] text-white text-xs sm:text-sm font-mono font-bold hover:bg-[#EAA827] hover:text-black transition-all shadow-md group"
            >
              <span>Schedule a meet</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
