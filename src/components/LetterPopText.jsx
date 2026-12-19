import React, { useEffect, useRef, useState } from 'react';

export default function LetterPopText({
  text,
  className = '',
  letterDelay = 34,
  baseDelay = 0,
  rootMargin = '0px 0px -110px 0px',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (entry.boundingClientRect.top > 0) {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.05,
        rootMargin,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  const words = text.split(' ');
  const totalChars = words.reduce((sum, w) => sum + w.length, 0);
  let runningIndex = 0;

  return (
    <span ref={ref} className={`inline ${className}`} aria-label={text}>
      {words.map((word, wIdx) => {
        const chars = word.split('');
        const wordNode = (
          <span key={wIdx} className="inline-block whitespace-nowrap" aria-hidden="true">
            {chars.map((char, cIdx) => {
              const idx = runningIndex++;
              return (
                <span
                  key={cIdx}
                  style={{
                    display: 'inline-block',
                    transitionProperty: 'opacity, transform, filter',
                    transitionDuration: '620ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    transitionDelay: isVisible
                      ? `${baseDelay + idx * letterDelay}ms`
                      : `${(totalChars - 1 - idx) * letterDelay}ms`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? 'translateY(0px) scale(1)'
                      : 'translateY(10px) scale(0.82)',
                    filter: isVisible ? 'blur(0px)' : 'blur(4px)',
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );

        return (
          <React.Fragment key={wIdx}>
            {wordNode}
            {wIdx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </span>
  );
}
