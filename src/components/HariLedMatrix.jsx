import React, { useEffect, useRef } from 'react';

// Dark mode: Orange #F2A91E -> White #FFFFFF on hover
const ORANGE = { r: 242, g: 169, b: 30 };
const WHITE = { r: 255, g: 255, b: 255 };
// Light mode: Soft black #23272E -> Orange #F2A91E on hover
const SOFT_BLACK = { r: 35, g: 39, b: 46 };

// Cycle timing in seconds
const CYCLE_DURATION = 9.0;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInCubic(t) {
  return t * t * t;
}

export default function HariLedMatrix() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    const sampleCanvas = document.createElement('canvas');
    const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });

    let rafId = null;
    let isCancelled = false;
    let isVisible = false;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let ambient = [];

    const mouse = { x: -9999, y: -9999, active: false };
    const startTime = performance.now();
    let isDark = document.documentElement.classList.contains('dark-mode');

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark-mode');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    function buildParticles() {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = Math.round(rect.width);
      height = Math.round(rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sampleCanvas.width = width;
      sampleCanvas.height = height;
      sampleCtx.clearRect(0, 0, width, height);

      // Bold geometric "HARI" silhouette for crisp particle sampling
      const maxFontByH = height * 0.78;
      const maxFontByW = width * 0.27;
      const fontSize = Math.round(Math.max(54, Math.min(maxFontByH, maxFontByW)));

      sampleCtx.fillStyle = '#FFFFFF';
      sampleCtx.textAlign = 'center';
      sampleCtx.textBaseline = 'middle';
      sampleCtx.font = `900 ${fontSize}px "Poppins", "Inter", "Arial Black", sans-serif`;

      const text = 'HARI';
      const tracking = fontSize * 0.17;
      const chars = text.split('');
      const charWidths = chars.map((ch) => sampleCtx.measureText(ch).width);
      const totalW = charWidths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);

      let cursorX = (width - totalW) * 0.5;
      chars.forEach((ch, idx) => {
        const cw = charWidths[idx];
        sampleCtx.fillText(ch, cursorX + cw * 0.5, height * 0.5);
        cursorX += cw + tracking;
      });

      const { data } = sampleCtx.getImageData(0, 0, width, height);

      // Fine sampling for thousands of tiny individual particles (not blocks)
      const area = width * height;
      let step = Math.max(3, Math.min(5, Math.round(Math.sqrt(area / 6200))));
      let list = [];

      const collect = (s) => {
        const arr = [];
        for (let y = 0; y < height; y += s) {
          for (let x = 0; x < width; x += s) {
            if (data[(y * width + x) * 4 + 3] < 128) continue;

            // Organic target micro-jitter so letters feel fluid, not blocky
            const tx = x + (Math.random() - 0.5) * (s * 0.65);
            const ty = y + (Math.random() - 0.5) * (s * 0.65);

            // Horizontal position normalized (0 = left, 1 = right)
            const nx = Math.max(0, Math.min(1, tx / width));

            // Stagger lifecycle phase from right to left so a continuous wave flows across "HARI"
            const phaseOffset = (1 - nx) * 0.28 + Math.random() * 0.14;

            arr.push({
              tx,
              ty,
              size: 0.55 + Math.random() * 0.72,
              enterOffsetX: width * (0.28 + Math.random() * 0.42),
              exitOffsetX: width * (0.25 + Math.random() * 0.38),
              waveAmp: (Math.random() - 0.5) * 26,
              exitDriftY: (Math.random() - 0.5) * 58,
              wavePhase: Math.random() * Math.PI * 2,
              phaseOffset,
              speedVar: 0.9 + Math.random() * 0.2,
              baseAlpha: 0.72 + Math.random() * 0.28,
              whiteMix: 0, // 0 = #F2A91E orange, 1 = #FFFFFF white
            });
          }
        }
        return arr;
      };

      list = collect(step);
      // If too dense on large desktop screens, gently step up to stay silky 60fps
      while (list.length > 4400 && step < 7) {
        step += 1;
        list = collect(step);
      }

      particles = list;

      // Subtle drifting ambient right-to-left micro-sparks
      const ambCount = Math.min(70, Math.max(30, Math.floor(width / 18)));
      ambient = Array.from({ length: ambCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: -0.25 - Math.random() * 0.55,
        vy: (Math.random() - 0.5) * 0.18,
        size: 0.5 + Math.random() * 0.65,
        alpha: 0.1 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function render(now) {
      if (isCancelled) return;
      const elapsed = (now - startTime) * 0.001;

      // Transparent canvas so particles float seamlessly over the footer
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle continuous right-to-left ambient dust
      const baseCol = isDark ? ORANGE : SOFT_BLACK;
      const hoverCol = isDark ? WHITE : ORANGE;
      ctx.fillStyle = `rgb(${baseCol.r},${baseCol.g},${baseCol.b})`;
      for (let i = 0; i < ambient.length; i++) {
        const a = ambient[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -6) {
          a.x = width + 6;
          a.y = Math.random() * height;
        }
        if (a.y < -6) a.y = height + 6;
        if (a.y > height + 6) a.y = -6;

        ctx.globalAlpha = a.alpha * (0.65 + 0.35 * Math.sin(elapsed * 1.6 + a.phase));
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
        ctx.fill();
      }

      const hoverRadius = Math.max(58, Math.min(125, width * 0.11));
      const hoverRadiusSq = hoverRadius * hoverRadius;

      // 2. Main "HARI" continuous right-to-left particle flow
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Continuous normalized lifecycle t in [0, 1)
        const raw = (elapsed * p.speedVar) / CYCLE_DURATION - p.phaseOffset;
        const t = ((raw % 1) + 1) % 1;

        let x = p.tx;
        let y = p.ty;
        let alpha = p.baseAlpha;
        let glowStrength = 0;

        if (t < 0.24) {
          // ENTERING (RIGHT SIDE): soft energetic glow as particles flow in
          const u = t / 0.24;
          const e = easeOutCubic(u);
          const inv = 1 - e;
          x = p.tx + p.enterOffsetX * inv;
          y = p.ty + Math.sin(u * Math.PI * 1.5 + p.wavePhase) * p.waveAmp * inv;
          alpha = p.baseAlpha * Math.min(1, u * 1.45);
          glowStrength = inv * 0.42;
        } else if (t < 0.72) {
          // ASSEMBLED: crisp readable "HARI" with subtle breathing drift
          const breathe = Math.sin(elapsed * 1.5 + p.wavePhase);
          x = p.tx + breathe * 0.55;
          y = p.ty + Math.cos(elapsed * 1.2 + p.wavePhase) * 0.55;
          alpha = p.baseAlpha * (0.9 + 0.1 * breathe);
          glowStrength = 0.06;
        } else {
          // DISINTEGRATING (LEFT SIDE): dimmed glow fading softly away
          const u = (t - 0.72) / 0.28;
          const e = easeInCubic(u);
          x = p.tx - p.exitOffsetX * e;
          y = p.ty + p.exitDriftY * e + Math.sin(u * Math.PI * 2 + p.wavePhase) * 8 * u;
          alpha = p.baseAlpha * (1 - e) * 0.82;
          glowStrength = (1 - e) * 0.03;
        }

        if (alpha <= 0.02 || x < -20 || x > width + 20) continue;

        // Smooth mouse proximity color transition:
        // Dark mode: Orange (#F2A91E) -> White (#FFFFFF)
        // Light mode: Soft black (#23272E) -> Orange (#F2A91E)
        let targetMix = 0;
        if (mouse.active) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < hoverRadiusSq) {
            const dist = Math.sqrt(distSq);
            targetMix = 1 - dist / hoverRadius;
          }
        }
        p.whiteMix += (targetMix - p.whiteMix) * (targetMix > p.whiteMix ? 0.18 : 0.06);

        const mix = p.whiteMix;
        const r = Math.round(baseCol.r + (hoverCol.r - baseCol.r) * mix);
        const g = Math.round(baseCol.g + (hoverCol.g - baseCol.g) * mix);
        const b = Math.round(baseCol.b + (hoverCol.b - baseCol.b) * mix);
        const fillRgb = `rgb(${r},${g},${b})`;

        // Subtle directional glow (stronger on right-entering particles, dim on left-exiting)
        if (isDark && glowStrength > 0.04) {
          ctx.globalAlpha = alpha * glowStrength;
          ctx.fillStyle = fillRgb;
          ctx.beginPath();
          ctx.arc(x, y, p.size * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        // Tiny crisp particle core
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fillRgb;
        ctx.beginPath();
        ctx.arc(x, y, p.size + mix * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (isVisible) {
        rafId = requestAnimationFrame(render);
      }
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }

    function onPointerLeave() {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    }

    function onTouchMove(e) {
      if (!e.touches || !e.touches[0]) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.touches[0].clientX - rect.left;
      mouse.y = e.touches[0].clientY - rect.top;
      mouse.active = true;
    }

    const resizeObserver = new ResizeObserver(() => {
      buildParticles();
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    });
    resizeObserver.observe(container);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isCancelled) buildParticles();
      });
    } else {
      buildParticles();
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible = true;
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(render);
          } else {
            isVisible = false;
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        });
      },
      { threshold: 0.1 }
    );
    intersectionObserver.observe(container);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onPointerLeave);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[145px] sm:h-[195px] md:h-[225px] lg:h-[255px] bg-transparent overflow-hidden relative select-none"
      aria-label="HARI Continuous Particle Typography"
    >
      <canvas ref={canvasRef} className="block w-full h-full cursor-pointer" />
    </div>
  );
}
