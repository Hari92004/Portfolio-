# 🏠 Home Page (Hero Section) Design & Architecture Specification

> **File:** `homepage.md`  
> **Theme:** Deep Obsidian Teal Navy (`#04151F`) with Metallic Warm Gold (`#E7B965`) & 3D Character.  
> **Layout Concept:** 2-Column Split:  
> - **Left Side:** Name ("Hari Pangi") + Dynamic Role Switcher (`AIML` → `Web Dev` → `Full Stack` → `Embedded Systems`) + CTAs + Socials.  
> - **Right Side:** 3D Cartoon Character with continuous floating/waving animation (`animate-down-up`) & glowing holographic rings.

---

## 1. Visual Layout Structure

```
+---------------------------------------------------------------------------------------------------------+
|                                    FIXED NAVBAR (Logo | Links | Portal | Contact)                       |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|  [ LEFT COLUMN: 60% Width ]                               [ RIGHT COLUMN: 40% Width ]                   |
|                                                                                                         |
|  🟢 STATUS PILL: Available for Internships & Projects                                                   |
|                                                                 ( Holographic Rotating Rings )          |
|  Hello, I'm                                                                                             |
|  HARI PANGI                                                          [ 3D CARTOON CHARACTER ]           |
|                                                                           (Waving "Hii")                |
|  A passionate:                                                                 |                        |
|  > [ AIML  ──────>  Web Dev  ──────>  Full Stack  ──────>  Embedded ]          | (Floating Down-Up)     |
|    └────── Typewriter / Dynamic Text Cycling with Blinking Cursor ─────┘       |                        |
|                                                                                v                        |
|  "Computer Science & Engineering Student passionate about building scalable                             |
|   web apps, deep learning pipelines, and autonomous embedded robotics."                                 |
|                                                                     [ Live Status Tag: Team Lakshyabed ]|
|  [ EXPLORE PROJECTS ]   [ GET IN TOUCH ]   [ GITHUB REPOS ]                                             |
|                                                                                                         |
|  CONNECT: [GitHub] [LinkedIn] [Twitter/X] [Instagram] [Facebook]                                        |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
|  STATS BAR:  [ 18+ Repos ]     [ 6+ AI Models ]     [ 4+ IoT Systems ]     [ 99.9% Uptime ]             |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. Left Side Specifications (Identity & Dynamic Roles)

### A. Main Identity & Heading
* **Greeting:** `text-lg sm:text-xl font-mono text-[#8FA3AF] uppercase tracking-wider`
  * Text: `HELLO, I AM`
* **Name (H1):** `text-5xl sm:text-6xl lg:text-7xl font-black font-display tracking-tight text-white`
  * Accent Treatment: `HARI` in pure White (`#FFFFFF`), `PANGI` in metallic warm gold gradient (`#FFF1C2` → `#E7B965` → `#B88226`) with subtle drop shadow.

### B. Dynamic Role Rotation (The Cycling Titles)
Characterized by an interactive Terminal-style prompt:

```
> AI & ML Engineer
    ↓ (after 2.2s)
> Web Developer
    ↓ (after 2.2s)
> Full Stack Developer
    ↓ (after 2.2s)
> Embedded Systems & Robotics
    ↓ (loops back)
```

#### Roles Array:
1. **`AI & ML Engineer`** (Highlight: PyTorch, YOLO, Computer Vision, RAG)
2. **`Web Developer`** (Highlight: React 19, Tailwind CSS v3, Vite, Next.js)
3. **`Full Stack Developer`** (Highlight: Node.js, Express, MongoDB, REST APIs)
4. **`Embedded Systems & Robotics`** (Highlight: ESP32, Arduino, PID Tuning, Team Lakshyabed)

#### Typewriter Timing Configuration:
* **Typing Speed:** `80ms` per character
* **Deleting Speed:** `45ms` per character
* **Pause on Full Text:** `2200ms`
* **Blinking Cursor:** `2px × 24px` Gold/Cyan bar with `1s infinite pulse`

### C. Biography Paragraph
* **Font:** `Plus Jakarta Sans` / `Inter`, Regular `400`
* **Size:** `text-base sm:text-lg`, line-height `1.7`
* **Color:** `#8FA3AF` (Muted Slate Cyan)
* **Copy:**
  > *"Computer Science & Engineering student specializing in scalable full-stack web architectures, deep learning models, and autonomous embedded IoT robotics (Team Lakshyabed). Driven by building high-performance, futuristic digital systems."*

### D. Action Buttons (CTAs)
* **Button 1 (Primary - Explore Projects):**
  * Pill-shaped (`rounded-full`), Background Gold Gradient (`linear-gradient(90deg, #E7B965, #D49D42)`).
  * Text: Dark Navy (`#04151F`), Bold (`700`), `text-xs sm:text-sm uppercase tracking-wider`.
  * Shadow: `0 0 25px rgba(231, 185, 101, 0.4)`.
* **Button 2 (Secondary - Get in Touch):**
  * Dark Glass (`bg-[#0E202C]/80 border border-[#E7B965]/40 text-[#E7B965]`).
  * Hover: `border-[#E7B965] shadow-[0_0_20px_rgba(231,185,101,0.25)]`.
* **Button 3 (Outline - GitHub):**
  * Border `border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50`.

### E. Social Channels Bar
* Row of 5 circular/squircle icons:
  * GitHub (`https://github.com/Hari92004`)
  * LinkedIn (`https://www.linkedin.com/in/hari-pangi-2b46aa307/`)
  * Twitter / X (`https://x.com/335_is?t=Ri-3hKx2EMvo9-X_VchYKA&s=09`)
  * Instagram (`https://instagram.com/h_a_r_i_0_9_`)
  * Facebook (`https://www.facebook.com/share/1Aau8GYu9u/`)

---

## 3. Right Side Specifications (The 3D Cartoon Character)

### A. Visual Composition
* **Character Image:** 3D animated cartoon character (Harry Potter style with curly black hair, friendly smile, and waving hand).
* **Container Dimensions:** `w-72 sm:w-88 lg:w-[420px] aspect-square mx-auto`.
* **Holographic Orbital Rings:**
  * **Inner Ring:** Dashed cyan border rotating clockwise (`animate-[spin_24s_linear_infinite]`).
  * **Outer Ring:** Dotted gold/purple border rotating counter-clockwise (`animate-[spin_36s_linear_infinite_reverse]`).
  * **Backlight Glow:** Radial aura in `#0EA5E9` and `#E7B965` (`blur-[100px] animate-pulse`).

### B. Down-Up Floating Animation (`animate-down-up`)
Continuous smooth floating/bobbing motion:

```css
@keyframes downUpFloat {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(1.5deg);
  }
}

.animate-down-up {
  animation: downUpFloat 3.2s ease-in-out infinite;
}
```

### C. Live Telemetry Badge (Corner Overlay)
Floating status chip attached to the bottom of the character:
* Background: `#04151F` (90% opacity) + `border border-[#E7B965]/40` + `backdrop-blur-md`.
* Diode: Glowing green LED (`bg-emerald-400 animate-pulse`).
* Text: `TEAM LAKSHYABED • CSE 2026`.

---

## 4. Production-Ready React Implementation Code

```jsx
import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Terminal, Radio } from 'lucide-react';

const roles = [
  "AI & ML Engineer",
  "Web Developer",
  "Full Stack Developer",
  "Embedded Systems & Robotics"
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter Engine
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
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 bg-[#04151F] text-white overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-cyan-500/15 via-[#E7B965]/10 to-purple-600/15 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E202C] border border-[#E7B965]/30 text-[#E7B965] text-xs font-mono font-semibold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for Internships & Projects</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-4">
              Hello, I'm <br />
              <span className="text-white">Hari </span>
              <span className="bg-gradient-to-r from-[#FFF1C2] via-[#E7B965] to-[#B88226] bg-clip-text text-transparent drop-shadow-[0_4px_25px_rgba(231,185,101,0.3)]">
                Pangi
              </span>
            </h1>

            {/* Dynamic Typewriter Role */}
            <div className="min-h-[48px] flex items-center mb-6 px-4 py-2 rounded-xl bg-[#0E202C]/80 border border-slate-800 backdrop-blur-md">
              <Terminal className="w-4 h-4 text-[#E7B965] mr-3 shrink-0" />
              <span className="text-lg sm:text-2xl font-mono text-slate-300">
                {'> '}
                <span className="text-[#E7B965] font-bold">
                  {currentText}
                </span>
                <span className="inline-block w-2 h-6 bg-[#E7B965] ml-1.5 animate-pulse align-middle" />
              </span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#8FA3AF] max-w-2xl leading-relaxed mb-8">
              Computer Science & Engineering undergraduate specializing in scalable full-stack web applications, deep learning architectures, and autonomous embedded IoT robotics (Team Lakshyabed).
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#projects"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FFF1C2] via-[#E7B965] to-[#B88226] text-[#04151F] font-bold font-mono text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(231,185,101,0.35)] hover:scale-105 transition-all"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full bg-[#0E202C] border border-[#E7B965]/40 text-[#E7B965] font-bold font-mono text-xs uppercase tracking-wider hover:border-[#E7B965] transition-all"
              >
                Get in Touch
              </a>
              <a
                href="https://github.com/Hari92004"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 rounded-full bg-[#0E202C] border border-slate-800 text-slate-300 font-mono text-xs hover:text-white hover:border-slate-600 transition-all"
              >
                GitHub
              </a>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: 3D CHARACTER ================= */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-72 sm:w-88 md:w-[400px] aspect-square">
              
              {/* Rotating Orbital Rings */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-cyan-500/30 animate-[spin_24s_linear_infinite]" />
              <div className="absolute -inset-8 rounded-full border border-dotted border-[#E7B965]/30 animate-[spin_36s_linear_infinite_reverse]" />
              
              {/* Aura Light */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 to-[#E7B965]/20 blur-3xl animate-pulse" />

              {/* Character Container with Floating Down-Up Animation */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden p-2 bg-gradient-to-b from-[#E7B965]/40 via-[#0E202C] to-cyan-500/40 shadow-[0_0_45px_rgba(231,185,101,0.3)] animate-down-up">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#04151F]">
                  <img
                    src="/harry-potter-cartoon.jpg"
                    alt="Hari Pangi Character"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Bottom Telemetry Tag */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#04151F]/90 backdrop-blur-md border border-[#E7B965]/30 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold font-mono text-white">HARI PANGI</p>
                      <p className="text-[10px] text-[#E7B965] font-mono">TEAM LAKSHYABED &bull; CSE</p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
```

---

## 5. Verification Checklist
- [x] **Right Side:** 3D waving character in place with `animate-down-up` floating bobbing animation.
- [x] **Left Side:** Name "Hari Pangi" with white & gold dual-tone styling.
- [x] **Role Cycling Sequence:** `AIML` → `Web Development` → `Full Stack` → `Embedded Systems` in terminal prompt.
- [x] **Color Harmony:** Fully aligned with Deep Obsidian Navy (`#04151F`) and Metallic Warm Gold (`#E7B965`).
