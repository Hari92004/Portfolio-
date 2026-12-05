import React, { useEffect, useRef } from 'react';

export default function SciFiBackground({ darkMode = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    // Mouse coordinates
    const mouse = {
      x: null,
      y: null,
      radius: 160,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particle system configuration
    const particleCount = Math.min(Math.floor((width * height) / 14000), 100);
    let particles = [];

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
        this.baseColor = Math.random() > 0.4 ? '6, 182, 212' : '168, 85, 247'; // Cyan or Purple
        this.alpha = Math.random() * 0.6 + 0.2;
        this.pulse = Math.random() * Math.PI;
        this.pulseSpeed = 0.02 + Math.random() * 0.02;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around screen boundaries
        if (this.x < 0) this.x = width;
        else if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        else if (this.y > height) this.y = 0;

        // Mouse interaction: soft push away
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            const angle = Math.atan2(dy, dx);
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= Math.cos(angle) * force * 2.5;
            this.y -= Math.sin(angle) * force * 2.5;
          }
        }

        this.pulse += this.pulseSpeed;
      }

      draw() {
        const currentAlpha = Math.max(0.1, this.alpha + Math.sin(this.pulse) * 0.25);
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.baseColor}, ${darkMode ? currentAlpha : currentAlpha * 0.7})`;
        ctx.shadowBlur = darkMode ? 12 : 6;
        ctx.shadowColor = `rgba(${this.baseColor}, 0.8)`;
        ctx.fill();
        ctx.restore();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    initParticles();

    // Data packets that travel along connection lines
    let packets = [];
    const maxPackets = 12;

    class DataPacket {
      constructor(p1, p2) {
        this.p1 = p1;
        this.p2 = p2;
        this.progress = 0;
        this.speed = 0.015 + Math.random() * 0.02;
        this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, 0.9)' : 'rgba(217, 70, 239, 0.9)';
      }

      update() {
        this.progress += this.speed;
        return this.progress < 1;
      }

      draw() {
        const x = this.p1.x + (this.p2.x - this.p1.x) * this.progress;
        const y = this.p1.y + (this.p2.y - this.p1.y) * this.progress;
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00f0ff';
        ctx.fill();
        ctx.restore();
      }
    }

    // Connect particles
    const connectParticles = () => {
      const maxDistance = 140;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const opacity = (1 - dist / maxDistance) * (darkMode ? 0.35 : 0.2);
            ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();

            // Occasionally spawn a data packet between close nodes
            if (packets.length < maxPackets && Math.random() < 0.003 && dist < 100) {
              packets.push(new DataPacket(particles[i], particles[j]));
            }
          }
        }

        // Connect with mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const mdx = particles[i].x - mouse.x;
          const mdy = particles[i].y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < mouse.radius) {
            const mOpacity = (1 - mdist / mouse.radius) * 0.7;
            ctx.strokeStyle = `rgba(168, 85, 247, ${mOpacity})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    };

    // Render loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render Particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      // Render Connections
      connectParticles();

      // Render and update data packets
      packets = packets.filter((packet) => {
        const alive = packet.update();
        if (alive) packet.draw();
        return alive;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [darkMode]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Sci-Fi Ambient Glow Orbs */}
      <div 
        className={`absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full blur-[140px] transition-opacity duration-700 pointer-events-none ${
          darkMode ? 'bg-cyan-600/15 opacity-80' : 'bg-cyan-400/15 opacity-50'
        }`} 
      />
      <div 
        className={`absolute top-1/3 -right-32 w-[600px] h-[600px] rounded-full blur-[150px] transition-opacity duration-700 pointer-events-none ${
          darkMode ? 'bg-purple-600/15 opacity-80' : 'bg-purple-400/15 opacity-50'
        }`} 
      />
      <div 
        className={`absolute -bottom-32 left-1/3 w-[650px] h-[650px] rounded-full blur-[160px] transition-opacity duration-700 pointer-events-none ${
          darkMode ? 'bg-emerald-600/10 opacity-70' : 'bg-emerald-400/10 opacity-40'
        }`} 
      />

      {/* Cyber Grid Pattern with Horizon / Perspective */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          darkMode ? 'opacity-[0.04]' : 'opacity-[0.03]'
        }`}
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(6, 182, 212, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(6, 182, 212, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Sci-Fi Scanlines Effect (Subtle) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #000, #000 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Canvas for dynamic particles & neural constellations */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ mixBlendMode: darkMode ? 'screen' : 'multiply' }}
      />
    </div>
  );
}