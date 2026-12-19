import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ArrowDown, ArrowRight } from 'lucide-react';

function clamp01(val) {
  return Math.min(Math.max(val, 0), 1);
}

function range(p, start, end) {
  return clamp01((p - start) / (end - start));
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function createToonGradient() {
  const colors = new Uint8Array([95, 165, 225, 255]);
  const tex = new THREE.DataTexture(colors, 4, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

function createCanvasTexture(w, h, drawFn, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

function addOutline(mesh, threshold = 42, opacity = 0.08) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, threshold);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0x261d17, transparent: true, opacity })
  );
  mesh.add(line);
}

function createRoundedBoxGeo(w, h, d, r = 0.045) {
  const rad = Math.min(r, w * 0.22, h * 0.22, d * 0.22);
  const rw = Math.max(w - rad * 2, 0.01);
  const rh = Math.max(h - rad * 2, 0.01);
  const rd = Math.max(d - rad * 2, 0.01);
  const hw = rw / 2;
  const hh = rh / 2;
  const cr = Math.min(rad, hw * 0.5, hh * 0.5);

  const shape = new THREE.Shape();
  shape.moveTo(-hw + cr, -hh);
  shape.lineTo(hw - cr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  shape.lineTo(hw, hh - cr);
  shape.quadraticCurveTo(hw, hh, hw - cr, hh);
  shape.lineTo(-hw + cr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  shape.lineTo(-hw, -hh + cr);
  shape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: rd,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: rad,
    bevelThickness: rad,
    curveSegments: 8,
  });
  geo.center();
  return geo;
}

function createCurvedLeafPlant(potMat, rimMat, soilMat, leafMatA, leafMatB) {
  const group = new THREE.Group();

  // Ultra-Smooth Lathe Ceramic Pot (48 Segments, Curved Rim & Base)
  const potProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.19, 0.0),
    new THREE.Vector2(0.21, 0.04),
    new THREE.Vector2(0.27, 0.44),
    new THREE.Vector2(0.295, 0.48),
    new THREE.Vector2(0.295, 0.54),
    new THREE.Vector2(0.26, 0.54),
    new THREE.Vector2(0.25, 0.46),
  ];
  const pot = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 48), potMat);
  group.add(pot);

  const rimBand = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.022, 16, 48), rimMat);
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.y = 0.51;
  group.add(rimBand);

  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 36), soilMat);
  soil.position.y = 0.48;
  group.add(soil);

  // Curved Organic Leaf Shape
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.bezierCurveTo(0.14, 0.22, 0.16, 0.52, 0, 0.78);
  leafShape.bezierCurveTo(-0.16, 0.52, -0.14, 0.22, 0, 0);

  const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.008,
    bevelThickness: 0.008,
    curveSegments: 16,
  });

  const configs = [
    { rotY: 0.2, tiltX: 0.42, scale: 1.05, y: 0.52, mat: leafMatA },
    { rotY: 1.15, tiltX: 0.55, scale: 0.92, y: 0.5, mat: leafMatB },
    { rotY: 2.05, tiltX: 0.38, scale: 1.12, y: 0.53, mat: leafMatA },
    { rotY: 2.95, tiltX: 0.52, scale: 0.95, y: 0.51, mat: leafMatB },
    { rotY: 3.9, tiltX: 0.45, scale: 1.08, y: 0.52, mat: leafMatA },
    { rotY: 4.85, tiltX: 0.6, scale: 0.88, y: 0.5, mat: leafMatB },
    { rotY: 5.7, tiltX: 0.25, scale: 1.0, y: 0.55, mat: leafMatA },
  ];

  configs.forEach((cfg) => {
    const stemPivot = new THREE.Group();
    stemPivot.position.y = cfg.y;
    stemPivot.rotation.y = cfg.rotY;

    const leaf = new THREE.Mesh(leafGeo, cfg.mat);
    leaf.rotation.x = cfg.tiltX;
    leaf.scale.setScalar(cfg.scale);
    stemPivot.add(leaf);
    group.add(stemPivot);
  });

  return group;
}

function makeGearMesh(mat, radius = 0.22, teeth = 8) {
  const shape = new THREE.Shape();
  const inner = radius * 0.72;
  const step = (Math.PI * 2) / (teeth * 2);
  for (let i = 0; i < teeth * 2; i++) {
    const a1 = i * step;
    const a2 = a1 + step * 0.55;
    const r = i % 2 === 0 ? radius : inner;
    if (i === 0) shape.moveTo(Math.cos(a1) * r, Math.sin(a1) * r);
    else shape.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
    shape.lineTo(Math.cos(a2) * r, Math.sin(a2) * r);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, radius * 0.3, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false });
  const mesh = new THREE.Mesh(geo, mat);
  addOutline(mesh, 30);
  return mesh;
}

export default function CartoonLabIntro({ isDarkMode = true, onEnter }) {
  const trackRef = useRef(null);
  const hostRef = useRef(null);
  const chalkRef = useRef(null);
  const scrollHintRef = useRef(null);
  const veilRef = useRef(null);
  const hasCompletedRef = useRef(false);

  const finishIntro = () => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    onEnter();
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    let destroyed = false;
    let targetProgress = 0;
    let smoothProgress = 0;
    let rafId = null;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x12151a);

    const camera = new THREE.PerspectiveCamera(48, host.clientWidth / host.clientHeight, 0.1, 60);
    const lookTarget = new THREE.Vector3(-6, 2.55, -2.1);

    const gradientMap = createToonGradient();
    const toon = (color, extra = {}) =>
      new THREE.MeshToonMaterial({ color, gradientMap, ...extra });

    // Lighting (Slightly Darker Cozy Studio Mood + Top Spotlights)
    scene.add(new THREE.AmbientLight(0xffffff, isDarkMode ? 0.34 : 0.48));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.26);
    dirLight.position.set(4, 5, 3);
    scene.add(dirLight);

    const ceilingLight = new THREE.PointLight(0xffe0a3, 5.0, 14, 1.6);
    ceilingLight.position.set(0, 4.4, -1.5);
    scene.add(ceilingLight);

    const leftSpotLight = new THREE.PointLight(0xffcf75, 4.2, 9, 1.5);
    leftSpotLight.position.set(-2.9, 5.0, -3.8);
    scene.add(leftSpotLight);

    const rightSpotLight = new THREE.PointLight(0xffcf75, 4.2, 9, 1.5);
    rightSpotLight.position.set(2.9, 5.0, -3.8);
    scene.add(rightSpotLight);

    const lanternLight = new THREE.PointLight(0xeaa827, 4.5, 5.5, 1.6);
    lanternLight.position.set(-5.3, 1.55, -2.55);
    scene.add(lanternLight);

    const labGlowLight = new THREE.PointLight(0xeaa827, 3.2, 8, 1.5);
    labGlowLight.position.set(0, 2.2, -6.3);
    scene.add(labGlowLight);

    // High-Detail Procedural Textures (Matched to Portfolio Theme: #EAEAEA, #14171A, #EAA827)
    const floorTex = createCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(0, 0, w, h);
        const half = w / 2;
        for (let ty = 0; ty < 2; ty++) {
          for (let tx = 0; tx < 2; tx++) {
            const x = tx * half;
            const y = ty * half;
            const g = ctx.createLinearGradient(x, y, x + half, y + half);
            g.addColorStop(0, (tx + ty) % 2 === 0 ? '#232830' : '#1E2229');
            g.addColorStop(1, '#14171A');
            ctx.fillStyle = g;
            ctx.fillRect(x + 3, y + 3, half - 6, half - 6);
            ctx.strokeStyle = 'rgba(234, 168, 39, 0.14)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + 6, y + half - 6);
            ctx.lineTo(x + 6, y + 6);
            ctx.lineTo(x + half - 6, y + 6);
            ctx.stroke();
          }
        }
        ctx.strokeStyle = '#0A0C0F';
        ctx.lineWidth = 5;
        ctx.strokeRect(0, 0, half, half);
        ctx.strokeRect(half, 0, half, half);
        ctx.strokeRect(0, half, half, half);
        ctx.strokeRect(half, half, half, half);
      },
      5,
      4
    );

    const wallTex = createCanvasTexture(
      512,
      512,
      (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#0B0E12');
        g.addColorStop(0.4, '#0E1318');
        g.addColorStop(1, '#090C10');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 450; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.16)';
          ctx.fillRect((i * 67) % w, (i * 113) % h, 2, 2);
        }
      },
      2,
      1
    );

    const woodTex = createCanvasTexture(256, 512, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, '#945F33');
      g.addColorStop(0.5, '#A86D3D');
      g.addColorStop(1, '#8C582E');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let x = 10; x < w; x += 18) {
        ctx.strokeStyle = x % 36 === 10 ? 'rgba(20,23,26,0.22)' : 'rgba(255,215,160,0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 8, h * 0.3, x - 8, h * 0.7, x + 2, h);
        ctx.stroke();
      }
      // Subtle wood knot
      ctx.strokeStyle = 'rgba(20,23,26,0.18)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(w * 0.62, h * 0.38, 10, 26, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    const doorPanelTex = createCanvasTexture(256, 256, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#C7854B');
      g.addColorStop(1, '#AD6E39');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let x = 14; x < w; x += 22) {
        ctx.strokeStyle = 'rgba(20,23,26,0.16)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 5, h * 0.4, x - 5, h * 0.7, x, h);
        ctx.stroke();
      }
    });

    const rugTex = createCanvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#14171A';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 650; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.14)';
        ctx.fillRect((i * 43) % w, (i * 89) % h, 3, 2);
      }
      // Signature #EAA827 Gold Double Border
      ctx.strokeStyle = '#EAA827';
      ctx.lineWidth = 14;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.strokeStyle = '#0A0C0F';
      ctx.lineWidth = 4;
      ctx.strokeRect(11, 11, w - 22, h - 22);
      ctx.strokeRect(36, 36, w - 72, h - 72);
    });

    const labSignTex = createCanvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#0F1318';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#EAA827';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 72px "Lilita One", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText("HARI'S", w / 2, 110);
      ctx.fillStyle = '#EAA827';
      ctx.fillText('LAB', w / 2, 188);
      ctx.strokeStyle = '#EAA827';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(130, 212);
      ctx.lineTo(382, 212);
      ctx.stroke();
    });

    const poster1Tex = createCanvasTexture(256, 340, (ctx, w, h) => {
      ctx.fillStyle = '#14171A';
      ctx.fillRect(0, 0, w, h);
      ctx.font = 'bold 44px "Lilita One", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('DREAM', w / 2, 105);
      ctx.fillText('CODE', w / 2, 165);
      ctx.fillStyle = '#EAA827';
      ctx.fillText('BUILD', w / 2, 225);
      ctx.fillRect(48, 245, w - 96, 8);
    });

    const poster2Tex = createCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#14171A';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#EAA827';
      ctx.font = 'bold 92px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('</>', w / 2, 158);
    });

    const poster3Tex = createCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#14171A';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#EAA827';
      ctx.lineWidth = 10;
      ctx.strokeRect(78, 78, 100, 100);
      ctx.strokeRect(104, 104, 48, 48);
      for (let i = 95; i <= 165; i += 22) {
        ctx.beginPath();
        ctx.moveTo(i, 52);
        ctx.lineTo(i, 78);
        ctx.moveTo(i, 178);
        ctx.lineTo(i, 204);
        ctx.moveTo(52, i);
        ctx.lineTo(78, i);
        ctx.moveTo(178, i);
        ctx.lineTo(204, i);
        ctx.stroke();
      }
    });

    const poster4Tex = new THREE.TextureLoader().load('/pixel-avatar.jpg', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
    });

    // Live Digital Clock Texture for Shelf
    const clockCanvas = document.createElement('canvas');
    clockCanvas.width = 256;
    clockCanvas.height = 128;
    const clockCtx = clockCanvas.getContext('2d');
    const clockTex = new THREE.CanvasTexture(clockCanvas);
    clockTex.colorSpace = THREE.SRGBColorSpace;

    const drawClockFace = () => {
      if (!clockCtx) return;
      const now = new Date();
      const hrs = String(now.getHours() % 12 || 12).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
      clockCtx.fillStyle = '#0E1318';
      clockCtx.fillRect(0, 0, 256, 128);
      clockCtx.strokeStyle = '#EAA827';
      clockCtx.lineWidth = 6;
      clockCtx.strokeRect(6, 6, 244, 116);
      clockCtx.fillStyle = '#EAA827';
      clockCtx.font = 'bold 54px monospace';
      clockCtx.textAlign = 'center';
      clockCtx.textBaseline = 'middle';
      clockCtx.fillText(`${hrs}:${mins}`, 106, 66);
      clockCtx.fillStyle = '#FFFFFF';
      clockCtx.font = 'bold 26px monospace';
      clockCtx.fillText(ampm, 208, 70);
      clockTex.needsUpdate = true;
    };
    drawClockFace();
    const clockInterval = window.setInterval(drawClockFace, 10000);

    const windowTex = createCanvasTexture(256, 256, (ctx, w, h) => {
      // Deep Night Sky Gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#050811');
      grad.addColorStop(0.65, '#0D172A');
      grad.addColorStop(1, '#1A263D');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Night Stars & Moon Glow
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      for (let i = 0; i < 28; i++) {
        const sx = (i * 53 + 17) % w;
        const sy = (i * 37 + 11) % 130;
        ctx.fillRect(sx, sy, i % 3 === 0 ? 2 : 1.2, i % 3 === 0 ? 2 : 1.2);
      }
      ctx.fillStyle = '#FFF3C4';
      ctx.beginPath();
      ctx.arc(204, 48, 16, 0, Math.PI * 2);
      ctx.fill();

      // Horizon Tech Glow
      const glow = ctx.createLinearGradient(0, 150, 0, h);
      glow.addColorStop(0, 'rgba(234, 168, 39, 0)');
      glow.addColorStop(1, 'rgba(234, 168, 39, 0.28)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 150, w, h - 150);

      // Futuristic Tech City Skyscrapers
      const buildings = [
        { x: 6, y: 120, bw: 36, bh: 136, color: '#0B101B' },
        { x: 46, y: 82, bw: 44, bh: 174, color: '#111827' },
        { x: 96, y: 102, bw: 38, bh: 154, color: '#0B101B' },
        { x: 140, y: 68, bw: 50, bh: 188, color: '#111827' },
        { x: 196, y: 112, bw: 54, bh: 144, color: '#0B101B' },
      ];
      buildings.forEach((b, bIdx) => {
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.bw, b.bh);
        // Spire / Antenna
        if (bIdx === 1 || bIdx === 3) {
          ctx.fillStyle = '#EAA827';
          ctx.fillRect(b.x + b.bw / 2 - 1, b.y - 16, 2, 16);
        }
        // Glowing Tech City Windows (Gold & Cyan)
        for (let wy = b.y + 10; wy < h - 10; wy += 12) {
          for (let wx = b.x + 6; wx < b.x + b.bw - 8; wx += 9) {
            if ((wx + wy + bIdx) % 3 !== 0) {
              ctx.fillStyle = (wx + wy) % 2 === 0 ? '#EAA827' : '#38BDF8';
              ctx.fillRect(wx, wy, 4, 6);
            }
          }
        }
      });
    });

    // Deep Dark Doorway Interior Backdrop (No Boxy Monitors)
    const insideMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.5, 5.5),
      new THREE.MeshBasicMaterial({ color: 0x06080b })
    );
    insideMesh.position.set(0, 1.9, -7.2);
    scene.add(insideMesh);

    const addBox = (w, h, d, mat, x, y, z, parent = scene, outline = false, radius = 0.04) => {
      const geo = radius > 0 && Math.min(w, h, d) > radius * 2.5
        ? createRoundedBoxGeo(w, h, d, radius)
        : new THREE.BoxGeometry(w, h, d);
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      if (outline) addOutline(m, 45, 0.08);
      parent.add(m);
      return m;
    };

    // Room Shell (Portfolio Color Theme: #EAEAEA, #14171A, #EAA827)
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.9, metalness: 0.02 });
    const sideWallMat = new THREE.MeshStandardMaterial({ map: wallTex, color: 0xe2e2e2, roughness: 0.9, metalness: 0.02 });
    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0x3b322b, roughness: 0.72, metalness: 0.05 });
    const doorWoodMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xc2935b, roughness: 0.68, metalness: 0.05 });
    const doorPanelMat = new THREE.MeshStandardMaterial({ map: doorPanelTex, color: 0xd9a154, roughness: 0.68, metalness: 0.05 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x14171a, roughness: 0.65, metalness: 0.1 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xeaa827, roughness: 0.4, metalness: 0.35 });

    // Clean Tiled Floor (Orange-Bordered Rug Removed)
    const floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 10),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.78, metalness: 0.04 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    scene.add(floorMesh);

    // Ceiling + Visible #EAA827 Gold Cove Glow Strips + 2 Recessed Ceiling Spotlights
    const ceilMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 10),
      new THREE.MeshStandardMaterial({ color: isDarkMode ? 0x0d1014 : 0x262930, roughness: 0.9 })
    );
    ceilMesh.rotation.x = Math.PI / 2;
    ceilMesh.position.y = 5.4;
    scene.add(ceilMesh);

    const coveMat = new THREE.MeshBasicMaterial({ color: 0xeaa827 });
    addBox(11.8, 0.045, 0.08, coveMat, 0, 5.13, -4.86, scene, false, 0);
    addBox(0.08, 0.045, 9.8, coveMat, -5.86, 5.13, 0, scene, false, 0);
    addBox(0.08, 0.045, 9.8, coveMat, 5.86, 5.13, 0, scene, false, 0);

    // 2 Glowing Neon Ceiling Lights (Visible at z = -3.8 Inside Top View)
    [-2.9, 2.9].forEach((sx) => {
      const spotRim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 36), darkMat);
      spotRim.position.set(sx, 5.38, -3.8);
      scene.add(spotRim);

      const spotRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.025, 12, 36),
        new THREE.MeshBasicMaterial({ color: 0xeaa827 })
      );
      spotRing.rotation.x = Math.PI / 2;
      spotRing.position.set(sx, 5.35, -3.8);
      scene.add(spotRing);

      const spotGlow = new THREE.Mesh(
        new THREE.CircleGeometry(0.2, 36),
        new THREE.MeshBasicMaterial({ color: 0xfff5c0 })
      );
      spotGlow.rotation.x = Math.PI / 2;
      spotGlow.position.set(sx, 5.352, -3.8);
      scene.add(spotGlow);
    });

    // Moldings
    addBox(12, 0.25, 0.18, woodMat, 0, 5.26, -4.91);
    addBox(12, 0.25, 0.18, woodMat, 0, 0.125, -4.91);
    addBox(0.18, 0.25, 10, woodMat, -5.91, 5.26, 0);
    addBox(0.18, 0.25, 10, woodMat, -5.91, 0.125, 0);
    addBox(0.18, 0.25, 10, woodMat, 5.91, 5.26, 0);
    addBox(0.18, 0.25, 10, woodMat, 5.91, 0.125, 0);

    // Single Seamless Back Wall with Doorway Cutout (Zero Vertical Seam Above Door!)
    const backWallShape = new THREE.Shape();
    backWallShape.moveTo(-6, 0);
    backWallShape.lineTo(6, 0);
    backWallShape.lineTo(6, 5.4);
    backWallShape.lineTo(-6, 5.4);
    backWallShape.closePath();

    const doorHole = new THREE.Path();
    doorHole.moveTo(-1.0, 0);
    doorHole.lineTo(1.0, 0);
    doorHole.lineTo(1.0, 3.5);
    doorHole.lineTo(-1.0, 3.5);
    doorHole.closePath();
    backWallShape.holes.push(doorHole);

    const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, { depth: 0.2, bevelEnabled: false });
    // Normalize UVs across 12x5.4m so plaster texture is completely uniform
    const posAttr = backWallGeo.attributes.position;
    const uvAttr = backWallGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      uvAttr.setXY(i, (posAttr.getX(i) + 6) / 12, posAttr.getY(i) / 5.4);
    }
    const backWallMesh = new THREE.Mesh(backWallGeo, wallMat);
    backWallMesh.position.set(0, 0, -5.1);
    scene.add(backWallMesh);

    addBox(0.2, 5.4, 10, sideWallMat, -6.0, 2.7, 0, scene, false, 0);
    addBox(0.2, 5.4, 10, sideWallMat, 6.0, 2.7, 0, scene, false, 0);

    // Smooth Pendant Lamp (High-Segment Shade, Zero Faceted Edges)
    addBox(0.06, 0.9, 0.06, darkMat, 0, 4.95, -1.6, scene, false, 0.01);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.36, 48), darkMat);
    shade.position.set(0, 4.4, -1.6);
    scene.add(shade);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffe484 })
    );
    bulb.position.set(0, 4.22, -1.6);
    scene.add(bulb);

    // ================= LEFT WALL: "HARI'S LAB" BOARD + CABINET + LANTERN =================
    const boardGroup = new THREE.Group();
    boardGroup.position.set(-5.86, 3.15, -2.1);
    boardGroup.rotation.y = Math.PI / 2;
    scene.add(boardGroup);

    addBox(2.7, 1.45, 0.1, woodMat, 0, 0, 0, boardGroup);
    // Glowing Ring Light Around "HARI'S LAB" Board
    const boardNeonMat = new THREE.MeshBasicMaterial({ color: 0xeaa827 });
    addBox(2.8, 0.045, 0.05, boardNeonMat, 0, 0.74, 0.05, boardGroup, false, 0.01);
    addBox(2.8, 0.045, 0.05, boardNeonMat, 0, -0.74, 0.05, boardGroup, false, 0.01);
    addBox(0.045, 1.52, 0.05, boardNeonMat, -1.38, 0, 0.05, boardGroup, false, 0.01);
    addBox(0.045, 1.52, 0.05, boardNeonMat, 1.38, 0, 0.05, boardGroup, false, 0.01);
    const boardGlowLight = new THREE.PointLight(0xeaa827, 2.2, 4.5, 1.6);
    boardGlowLight.position.set(0, 0, 0.8);
    boardGroup.add(boardGlowLight);

    const signFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.42, 1.2),
      new THREE.MeshBasicMaterial({ map: labSignTex })
    );
    signFace.position.z = 0.055;
    boardGroup.add(signFace);

    // Wooden Side Cabinet Under Board
    addBox(0.95, 1.15, 2.1, woodMat, -5.45, 0.58, -2.2);
    addBox(0.05, 0.38, 0.85, doorWoodMat, -4.96, 0.84, -1.7);
    addBox(0.05, 0.38, 0.85, doorWoodMat, -4.96, 0.36, -1.7);
    // Glowing Lantern on Cabinet (Cabinet Plant Removed)
    addBox(0.32, 0.42, 0.32, darkMat, -5.4, 1.38, -2.55);
    addBox(0.22, 0.28, 0.22, new THREE.MeshBasicMaterial({ color: 0xffb347 }), -5.4, 1.38, -2.55, scene, false, 0.01);

    // ================= BACK WALL: SHELF + DIGITAL CLOCK + SWITCH + 3D DOOR + 4 POSTERS =================
    // Floating Shelf + Books (With Spine Labels) + Live Digital Clock
    addBox(2.0, 0.12, 0.45, woodMat, -2.75, 3.25, -4.72);
    const addBookWithSpine = (x, y, h, bgHex, label, txtHex = '#FFFFFF') => {
      addBox(0.14, h, 0.28, new THREE.MeshStandardMaterial({ color: bgHex, roughness: 0.7 }), x, y, -4.72);
      const spineTex = createCanvasTexture(96, 256, (ctx, cw, ch) => {
        ctx.fillStyle = bgHex;
        ctx.fillRect(0, 0, cw, ch);
        ctx.save();
        ctx.translate(cw / 2, ch / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = txtHex;
        ctx.font = 'bold 26px "Poppins", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, 0);
        ctx.restore();
      });
      const spineMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.11, h - 0.06),
        new THREE.MeshBasicMaterial({ map: spineTex })
      );
      spineMesh.position.set(x, y, -4.575);
      scene.add(spineMesh);
    };
    addBookWithSpine(-3.45, 3.57, 0.52, '#D97736', 'PYTHON', '#FFFFFF');
    addBookWithSpine(-3.28, 3.60, 0.58, '#3B6978', 'EMBEDDED', '#FFFFFF');
    addBookWithSpine(-3.11, 3.54, 0.46, '#EAA827', 'AI / ML', '#14171A');

    // Glowing Gold LED Strip Under Floating Shelf
    const shelfLightMat = new THREE.MeshBasicMaterial({ color: 0xeaa827 });
    addBox(1.9, 0.035, 0.04, shelfLightMat, -2.75, 3.18, -4.52, scene, false, 0.005);

    // Live Digital Desk Clock on Shelf
    addBox(0.68, 0.34, 0.24, darkMat, -2.25, 3.48, -4.72);
    const clockFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.6, 0.28),
      new THREE.MeshBasicMaterial({ map: clockTex })
    );
    clockFace.position.set(-2.25, 3.48, -4.59);
    scene.add(clockFace);

    // 4 Framed Posters on Right of Door with Glowing Gold Ring Light Borders
    const addPoster = (w, h, tex, x, y) => {
      addBox(w + 0.1, h + 0.1, 0.06, woodMat, x, y, -4.88);
      const neonMat = new THREE.MeshBasicMaterial({ color: 0xeaa827 });
      const nw = w + 0.14;
      const nh = h + 0.14;
      addBox(nw, 0.025, 0.03, neonMat, x, y + nh / 2, -4.85, scene, false, 0.005);
      addBox(nw, 0.025, 0.03, neonMat, x, y - nh / 2, -4.85, scene, false, 0.005);
      addBox(0.025, nh, 0.03, neonMat, x - nw / 2, y, -4.85, scene, false, 0.005);
      addBox(0.025, nh, 0.03, neonMat, x + nw / 2, y, -4.85, scene, false, 0.005);
      const pMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      pMesh.position.set(x, y, -4.84);
      scene.add(pMesh);
    };
    addPoster(0.85, 1.15, poster1Tex, 1.95, 3.15);
    addPoster(0.75, 0.75, poster2Tex, 2.95, 3.35);
    addPoster(0.68, 0.85, poster3Tex, 1.95, 1.9);
    addPoster(0.85, 0.85, poster4Tex, 2.95, 2.3);

    // Smooth Curved-Leaf 3D Plant on Top of Left-Side Table/Cabinet (Matte Terracotta Pot + Gold Rim)
    const cornerPlant3D = createCurvedLeafPlant(
      new THREE.MeshStandardMaterial({ color: 0xc66e41, roughness: 0.65, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ color: 0xeaa827, roughness: 0.45, metalness: 0.25 }),
      new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.95 }),
      new THREE.MeshStandardMaterial({ color: 0x4a7c3a, roughness: 0.65, side: THREE.DoubleSide }),
      new THREE.MeshStandardMaterial({ color: 0x5d9c48, roughness: 0.65, side: THREE.DoubleSide })
    );
    cornerPlant3D.scale.setScalar(0.58);
    cornerPlant3D.position.set(-5.4, 1.15, -1.75);
    scene.add(cornerPlant3D);

    // Right Wall 4-Pane Window
    addBox(0.14, 2.3, 2.2, woodMat, 5.88, 2.65, -1.8);
    const winMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 2.0),
      new THREE.MeshBasicMaterial({ map: windowTex })
    );
    winMesh.rotation.y = -Math.PI / 2;
    winMesh.position.set(5.8, 2.65, -1.8);
    scene.add(winMesh);
    addBox(0.16, 0.08, 1.95, woodMat, 5.8, 2.65, -1.8);
    addBox(0.16, 2.05, 0.08, woodMat, 5.8, 2.65, -1.8);

    // ================= 3D DOORWAY + HINGED DOOR + INSIDE LAB =================
    addBox(0.16, 3.55, 0.28, woodMat, -1.04, 1.78, -4.96);
    addBox(0.16, 3.55, 0.28, woodMat, 1.04, 1.78, -4.96);
    addBox(2.24, 0.16, 0.28, woodMat, 0, 3.54, -4.96);

    // Deep Black Interior Behind Doorway (Clean Minimal)
    labGlowLight.intensity = 3.2;

    // Hinged Door Pivot (Pivot on Left Hinge Edge x = -0.96)
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-0.96, 0, -4.92);
    scene.add(doorPivot);

    addBox(1.92, 3.45, 0.1, doorWoodMat, 0.96, 1.73, 0, doorPivot);
    // 4 Recessed Wood Panels (Textured)
    addBox(0.68, 1.15, 0.12, doorPanelMat, 0.52, 2.55, 0, doorPivot);
    addBox(0.68, 1.15, 0.12, doorPanelMat, 1.4, 2.55, 0, doorPivot);
    addBox(0.68, 1.15, 0.12, doorPanelMat, 0.52, 1.05, 0, doorPivot);
    addBox(0.68, 1.15, 0.12, doorPanelMat, 1.4, 1.05, 0, doorPivot);
    // Brass Doorknob
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), goldMat);
    knob.position.set(1.7, 1.65, 0.09);
    addOutline(knob);
    doorPivot.add(knob);

    // Scroll Handling & Resize
    const updateTarget = () => {
      const el = trackRef.current;
      if (!el) return;
      const maxScroll = el.offsetHeight - window.innerHeight;
      if (maxScroll > 0) {
        const y = window.scrollY || window.pageYOffset || 0;
        targetProgress = clamp01(y / maxScroll);
      }
    };

    const onResize = () => {
      if (!host || destroyed) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
      updateTarget();
    };

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateTarget();

    // 60fps Render & Camera Loop
    let time = 0;
    const animate = () => {
      if (destroyed) return;
      time += 0.016;

      const diff = targetProgress - smoothProgress;
      if (Math.abs(diff) > 0.00025) {
        smoothProgress += diff * 0.12;
      } else {
        smoothProgress = targetProgress;
      }

      const p = clamp01(smoothProgress);

      // Animate Lantern Glow
      lanternLight.intensity = 5.5 + Math.sin(time * 3) * 0.6;

      // Stage 1: Chalkboard Overlay (0% - 12%)
      if (chalkRef.current) {
        const cOut = smoothstep(range(p, 0.08, 0.15));
        chalkRef.current.style.opacity = String(1 - cOut);
        chalkRef.current.style.transform = `scale(${1 + cOut * 0.12})`;
        chalkRef.current.style.visibility = cOut >= 0.99 ? 'hidden' : 'visible';
      }
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(clamp01(1 - p / 0.08));
      }

      // Stages 2-6: Real 3D Camera Path
      const turnT = smoothstep(range(p, 0.26, 0.50)); // Left Wall -> Wide Hall
      const walkT = smoothstep(range(p, 0.50, 0.68)); // Walk to Framed Door View (Shelf + Posters Visible)
      const doorT = smoothstep(range(p, 0.66, 0.82)); // Door Opens in That Framed View
      const enterT = smoothstep(range(p, 0.82, 1.0)); // Enter Lab Through Open Door

      // Camera Position
      let cx = lerp(-2.2, 0, turnT);
      let cy = lerp(2.85, 2.25, turnT);
      let cz = lerp(-1.8, 3.6, turnT);

      // Target LookAt
      let lx = lerp(-5.86, 0, turnT);
      let ly = lerp(3.0, 2.1, turnT);
      let lz = lerp(-2.1, -5.0, turnT);

      if (walkT > 0) {
        cz = lerp(cz, -0.35, walkT);
        cy = lerp(cy, 2.05, walkT);
        ly = lerp(ly, 1.95, walkT);
      }

      if (enterT > 0) {
        cz = lerp(cz, -5.75, enterT);
        cy = lerp(cy, 1.9, enterT);
        lz = lerp(lz, -7.2, enterT);
      }

      camera.position.set(cx, cy, cz);
      lookTarget.set(lx, ly, lz);
      camera.lookAt(lookTarget);

      // 3D Door Rotation (Swings Inward into -Z)
      doorPivot.rotation.y = lerp(0, 1.85, doorT);

      // Smooth Blurred-Black Transition Veil into Live Portfolio (80% - 100%)
      if (veilRef.current) {
        const blurT = smoothstep(range(p, 0.80, 0.99));
        veilRef.current.style.opacity = String(blurT);
        veilRef.current.style.backdropFilter = `blur(${blurT * 18}px)`;
        veilRef.current.style.webkitBackdropFilter = `blur(${blurT * 18}px)`;
      }

      renderer.render(scene, camera);

      if (p >= 0.988) {
        finishIntro();
        return;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      destroyed = true;
      window.clearInterval(clockInterval);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={trackRef} className="hidden md:block relative w-full h-[560vh] bg-[#0A0C0F] select-none">
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#0A0C0F]">
        {/* Three.js 3D WebGL Canvas */}
        <div ref={hostRef} className="absolute inset-0 w-full h-full" />

        {/* Stage 1 (0% - 12%): Portfolio-Themed "I AM HARI" Intro + Chalk Doodles */}
        <div
          ref={chalkRef}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0A0C0F] pointer-events-none overflow-hidden"
        >
          {/* Animated Sketch Doodles Around "I AM HARI" Card */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 700"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-85 pointer-events-none"
          >
            {/* Glowing Gold Lightbulb (Top-Left) */}
            <g transform="translate(130, 125) rotate(-12)" className="animate-pulse">
              <path
                d="M42 16 C22 16, 10 31, 10 47 C10 61, 20 69, 26 79 H58 C64 69, 74 61, 74 47 C74 31, 62 16, 42 16Z"
                fill="none"
                stroke="#EAA827"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M30 87 H54 M33 95 H51" stroke="#EAA827" strokeWidth="4" strokeLinecap="round" />
              <path d="M42 38 V58 M34 45 L42 38 L50 45" stroke="#EAA827" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M42 -6 V6 M8 16 L16 24 M76 16 L68 24 M-2 46 H6 M86 46 H78" stroke="#EAA827" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Paper Airplane (Top-Right) */}
            <g transform="translate(970, 115)">
              <path
                d="M0 32 L88 6 L44 68 L34 42 Z M88 6 L34 42"
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </g>

            {/* Paper Airplane (Bottom-Left) */}
            <g transform="translate(155, 490) rotate(-6)">
              <path
                d="M0 28 L76 4 L38 58 L28 36 Z M76 4 L28 36"
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </g>

            {/* Sketch Gear (Bottom-Right) */}
            <g transform="translate(1035, 470)">
              <g className="animate-[spin_16s_linear_infinite]">
                <path
                  d="M-8 -36 L8 -36 L11 -26 A26 26 0 0 1 19 -22 L28 -27 L39 -16 L34 -7 A26 26 0 0 1 38 1 L48 4 L48 20 L38 23 A26 26 0 0 1 34 31 L39 40 L28 51 L19 46 A26 26 0 0 1 11 50 L8 60 L-8 60 L-11 50 A26 26 0 0 1 -19 46 L-28 51 L-39 40 L-34 31 A26 26 0 0 1 -38 23 L-48 20 L-48 4 L-38 1 A26 26 0 0 1 -34 -7 L-39 -16 L-28 -27 L-19 -22 A26 26 0 0 1 -11 -26 Z"
                  transform="translate(0, -12)"
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <circle cx="0" cy="0" r="12" fill="none" stroke="#9CA3AF" strokeWidth="3.5" />
              </g>
            </g>

            {/* 4-Point Sparkles */}
            <path
              d="M95 435 L100 449 L114 454 L100 459 L95 473 L90 459 L76 454 L90 449 Z"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="2.5"
            />
            <path
              d="M945 555 L950 569 L964 574 L950 579 L945 593 L940 579 L926 574 L940 569 Z"
              fill="#EAA827"
            />
          </svg>

          <div
            style={{ backgroundColor: '#12161B' }}
            className="relative px-14 py-9 border-[4px] border-[#EAA827] shadow-[10px_12px_0px_#000] -rotate-2 text-center"
          >
            <span
              style={{ fontFamily: '"Lilita One", sans-serif', color: '#FFFFFF' }}
              className="block text-3xl lg:text-4xl tracking-wider mb-1"
            >
              I AM
            </span>
            <h1
              style={{ fontFamily: '"Lilita One", sans-serif' }}
              className="text-7xl lg:text-9xl text-[#EAA827] tracking-tight leading-none drop-shadow-[4px_4px_0px_#000]"
            >
              HARI
            </h1>
            <div className="w-44 h-2 mx-auto mt-3 rounded-full bg-[#EAA827] border-2 border-black" />
          </div>
        </div>

        {/* Minimal Skip Pill */}
        <button
          type="button"
          onClick={finishIntro}
          className="absolute top-6 right-8 z-50 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#14171A]/90 border-2 border-white/80 text-white text-xs font-mono font-extrabold shadow-[3px_3px_0px_#000] hover:bg-[#EAA827] hover:text-black hover:border-black transition-all cursor-pointer"
        >
          <span>SKIP</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {/* Scroll Prompt */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 px-5 py-2 rounded-full bg-[#14171A]/90 border-2 border-white/80 text-white flex items-center gap-2 shadow-[4px_4px_0px_#000] animate-bounce pointer-events-none"
        >
          <span className="text-xs font-mono font-extrabold uppercase tracking-widest">
            Scroll To Enter Lab
          </span>
          <ArrowDown className="w-4 h-4 text-[#EAA827]" />
        </div>

        {/* Final Smooth Blurred-Black/Light Transition Veil into Live Portfolio */}
        <div
          ref={veilRef}
          style={{ opacity: 0 }}
          className={`absolute inset-0 z-50 pointer-events-none ${
            isDarkMode ? 'bg-[#0A0C0F]' : 'bg-[#EAEAEA]'
          }`}
        />
      </div>
    </div>
  );
}
