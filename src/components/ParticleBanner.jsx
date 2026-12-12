import React, { useEffect, useRef } from 'react';

const HOLD_DURATION = 3400; // ms sharp image hold
const TRANSITION_DURATION = 2600; // ms right-to-left particle sweep

/**
 * Draw an image onto a canvas using object-fit: cover math.
 */
function drawCover(ctx, img, w, h) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let drawW, drawH, offsetX, offsetY;

  if (imgRatio > boxRatio) {
    drawH = h;
    drawW = h * imgRatio;
    offsetX = (w - drawW) * 0.5;
    offsetY = 0;
  } else {
    drawW = w;
    drawH = w / imgRatio;
    offsetX = 0;
    offsetY = (h - drawH) * 0.5;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Smooth cubic-quintic blend easing for cinematic deceleration.
 */
function easeOutExpoish(t) {
  return 1 - Math.pow(1 - t, 3.6);
}

export default function ParticleBanner({ images }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !images || images.length === 0) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    let isCancelled = false;
    let rafId = null;
    let holdTimer = null;

    let width = 0;
    let height = 0;
    let dpr = 1;

    let loadedImages = [];
    let currentIdx = 0;
    let nextIdx = 1 % images.length;
    let isTransitioning = false;
    let transitionStart = 0;
    let particles = [];

    // Offscreen canvases for crisp base frames & pixel sampling
    const currentCanvas = document.createElement('canvas');
    const currentCtx = currentCanvas.getContext('2d');
    const nextCanvas = document.createElement('canvas');
    const nextCtx = nextCanvas.getContext('2d');
    const sampleCanvas = document.createElement('canvas');
    const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });

    function resize() {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = Math.round(rect.width);
      height = Math.round(rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      currentCanvas.width = Math.round(width * dpr);
      currentCanvas.height = Math.round(height * dpr);
      currentCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nextCanvas.width = Math.round(width * dpr);
      nextCanvas.height = Math.round(height * dpr);
      nextCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sampleCanvas.width = width;
      sampleCanvas.height = height;

      if (loadedImages[currentIdx]) {
        drawCover(currentCtx, loadedImages[currentIdx], width, height);
        if (!isTransitioning) {
          ctx.drawImage(currentCanvas, 0, 0, width, height);
        }
      }
      if (loadedImages[nextIdx]) {
        drawCover(nextCtx, loadedImages[nextIdx], width, height);
      }
    }

    function buildParticles(img) {
      if (!img || width === 0 || height === 0) return [];

      sampleCtx.clearRect(0, 0, width, height);
      drawCover(sampleCtx, img, width, height);
      const { data } = sampleCtx.getImageData(0, 0, width, height);

      // Mobile-optimized adaptive grid step (~3,000 - 5,500 particles for 60fps)
      const area = width * height;
      const targetCount = Math.min(5200, Math.max(2600, Math.floor(area / 18)));
      const step = Math.max(3, Math.round(Math.sqrt(area / targetCount)));

      const list = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const i = (y * width + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Normalized horizontal position (right edge = 0, left edge = 1)
          const rtl = 1 - x / width;

          // Subtle organic delay so particles sweep smoothly from right to left
          const delay = rtl * 0.48 + Math.random() * 0.14;
          const duration = 0.36 + Math.random() * 0.16;

          // Start far to the right with slight vertical scatter
          const startX = width + 30 + Math.random() * (width * 0.55);
          const jitterY = (Math.random() - 0.5) * 42;
          const waveAmp = (Math.random() - 0.5) * 26;
          const waveFreq = 1 + Math.random() * 1.4;
          const size = step * (0.72 + Math.random() * 0.48);

          // Brightness for selective subtle sci-fi glow
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          list.push({
            tx: x,
            ty: y,
            startX,
            startY: y + jitterY,
            waveAmp,
            waveFreq,
            delay,
            duration,
            size,
            color: `rgb(${r},${g},${b})`,
            isBright: lum > 155,
          });
        }
      }

      return list;
    }

    function scheduleNextTransition() {
      if (isCancelled || loadedImages.length < 2) return;
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        if (isCancelled) return;
        startTransition();
      }, HOLD_DURATION);
    }

    function startTransition() {
      if (isCancelled || loadedImages.length < 2) return;

      nextIdx = (currentIdx + 1) % loadedImages.length;
      const curImg = loadedImages[currentIdx];
      const nxtImg = loadedImages[nextIdx];

      drawCover(currentCtx, curImg, width, height);
      drawCover(nextCtx, nxtImg, width, height);
      particles = buildParticles(nxtImg);

      isTransitioning = true;
      transitionStart = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    }

    function renderFrame(now) {
      if (isCancelled) return;

      const elapsed = now - transitionStart;
      const globalT = Math.min(1, elapsed / TRANSITION_DURATION);

      // 1. Draw the outgoing image as the base layer
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(currentCanvas, 0, 0, width, height);

      // 2. Smooth right-to-left wipe revealing the crisp incoming image behind settled particles
      const waveEdge = width * (1.28 - globalT * 1.62);
      const revealX = Math.max(0, Math.min(width, waveEdge + width * 0.22));
      if (revealX < width) {
        const revealW = width - revealX;
        ctx.save();
        ctx.beginPath();
        ctx.rect(revealX, 0, revealW, height);
        ctx.clip();
        ctx.globalAlpha = Math.min(1, Math.max(0, (globalT - 0.14) / 0.72));
        ctx.drawImage(nextCanvas, 0, 0, width, height);
        ctx.restore();
      }

      // 3. Draw flowing particles with organic motion trails
      ctx.globalAlpha = 1;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const localRaw = (globalT - p.delay) / p.duration;
        if (localRaw <= 0) continue;

        const lt = localRaw >= 1 ? 1 : localRaw;
        const ease = easeOutExpoish(lt);
        const inv = 1 - ease;

        // Current particle position
        const waveY = Math.sin(lt * Math.PI * p.waveFreq) * p.waveAmp * inv;
        const px = p.startX + (p.tx - p.startX) * ease;
        const py = p.startY + (p.ty - p.startY) * ease + waveY;

        // Skip drawing particles already settled cleanly into the revealed sharp image
        if (lt >= 1 && globalT > 0.72) continue;

        // Slight trailing tail point behind the moving particle
        if (inv > 0.04 && px > -40 && px < width + 60) {
          const tailLen = Math.min(34, 8 + inv * 32);
          ctx.globalAlpha = 0.28 + 0.55 * (1 - inv);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1.2, p.size * 0.65);
          ctx.beginPath();
          ctx.moveTo(px + tailLen, py - waveY * 0.18);
          ctx.lineTo(px, py);
          ctx.stroke();
        }

        // Core pixel particle
        ctx.globalAlpha = 0.85 + 0.15 * ease;
        ctx.fillStyle = p.color;
        const s = p.size * (0.9 + 0.35 * inv);
        ctx.fillRect(px - s * 0.5, py - s * 0.5, s, s);
      }

      // 4. Lightweight additive glow pass for bright sci-fi particles
      if (globalT < 0.92) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.28 * Math.sin(globalT * Math.PI);
        for (let i = 0; i < particles.length; i += 2) {
          const p = particles[i];
          if (!p.isBright) continue;
          const localRaw = (globalT - p.delay) / p.duration;
          if (localRaw <= 0 || localRaw >= 0.96) continue;
          const ease = easeOutExpoish(localRaw);
          const inv = 1 - ease;
          const waveY = Math.sin(localRaw * Math.PI * p.waveFreq) * p.waveAmp * inv;
          const px = p.startX + (p.tx - p.startX) * ease;
          const py = p.startY + (p.ty - p.startY) * ease + waveY;
          if (px < -10 || px > width + 10) continue;

          const gs = p.size * 2.1;
          ctx.fillStyle = p.color;
          ctx.fillRect(px - gs * 0.5, py - gs * 0.5, gs, gs);
        }
        ctx.restore();
      }

      // 5. Subtle leading energy wave shimmer
      if (globalT > 0.04 && globalT < 0.96) {
        const glowX = width * (1.12 - globalT * 1.32);
        const grad = ctx.createLinearGradient(glowX - 36, 0, glowX + 36, 0);
        grad.addColorStop(0, 'rgba(234, 168, 39, 0)');
        grad.addColorStop(0.5, 'rgba(234, 168, 39, 0.22)');
        grad.addColorStop(1, 'rgba(234, 168, 39, 0)');
        ctx.globalAlpha = Math.sin(globalT * Math.PI);
        ctx.fillStyle = grad;
        ctx.fillRect(glowX - 36, 0, 72, height);
      }

      ctx.globalAlpha = 1;

      if (globalT < 1) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        // Transition complete — commit razor-sharp incoming image
        currentIdx = nextIdx;
        isTransitioning = false;
        ctx.drawImage(nextCanvas, 0, 0, width, height);
        scheduleNextTransition();
      }
    }

    // Load all 4 banner images before starting animation loop
    const imagePromises = images.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = src;
        })
    );

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);
    resize();

    Promise.all(imagePromises).then((imgs) => {
      if (isCancelled) return;
      loadedImages = imgs.filter(Boolean);
      if (loadedImages.length === 0) return;
      resize();
      drawCover(currentCtx, loadedImages[0], width, height);
      ctx.drawImage(currentCanvas, 0, 0, width, height);
      scheduleNextTransition();
    });

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(holdTimer);
      resizeObserver.disconnect();
    };
  }, [images]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
