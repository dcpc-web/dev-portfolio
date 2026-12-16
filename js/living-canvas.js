/* ==========================================================================
   DCPC Living Canvas — Continuously Flowing, Scroll-Reactive Aurora & Particles
   ========================================================================== */

(function () {
  "use strict";

  const canvas = document.getElementById("living-bg");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = 1;

  // Color state (smoothly interpolated on scroll)
  const currentPrimary = [166, 43, 69];
  const currentSecondary = [229, 169, 59];
  const targetPrimary = [166, 43, 69];
  const targetSecondary = [229, 169, 59];

  // Scroll & pointer state
  let lastScrollY = window.scrollY || 0;
  let scrollVelocity = 0;
  let pointerX = 0.5;
  let pointerY = 0.35;
  let hasPointer = false;

  // Floating particles
  const PARTICLE_COUNT = 42;
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    size: 1 + (i % 3) * 0.75,
    speedX: (Math.random() - 0.5) * 0.00018,
    speedY: -0.00012 - Math.random() * 0.00022,
    depth: 0.35 + Math.random() * 0.85,
    alpha: 0.16 + Math.random() * 0.34,
    phase: Math.random() * Math.PI * 2
  }));

  // Confetti particles for cheeky Easter egg
  const confetti = [];
  const CONFETTI_COLORS = ["#E5A93B", "#A62B45", "#38BDF8", "#22C55E", "#F4F1EA", "#FF6B2B"];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function rgba(rgb, alpha) {
    return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha})`;
  }

  function drawRibbon(time, idx, baseYRatio, amp, freq, color, alpha) {
    const baseY = height * baseYRatio;
    const waveSpeed = time * (0.42 + idx * 0.12);
    const surge = Math.min(28, scrollVelocity * 0.45);

    ctx.beginPath();
    ctx.moveTo(-40, height + 40);

    const step = Math.max(48, Math.floor(width / 14));
    for (let x = -40; x <= width + step; x += step) {
      const nx = x / Math.max(width, 1);
      const y =
        baseY +
        Math.sin(nx * freq + waveSpeed + idx) * (amp + surge) +
        Math.cos(nx * (freq * 0.55) - waveSpeed * 0.7) * (amp * 0.55);
      ctx.lineTo(x, y);
    }

    ctx.lineTo(width + 40, height + 40);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, baseY - amp * 1.8, 0, height);
    grad.addColorStop(0, rgba(color, alpha));
    grad.addColorStop(0.55, rgba(color, alpha * 0.35));
    grad.addColorStop(1, "rgba(7, 8, 12, 0)");
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function renderFrame(nowMs, staticOnly) {
    const t = nowMs * 0.001;

    // Smoothly interpolate target palette
    const lerpFactor = staticOnly ? 1 : 0.045;
    for (let c = 0; c < 3; c++) {
      currentPrimary[c] = lerp(currentPrimary[c], targetPrimary[c], lerpFactor);
      currentSecondary[c] = lerp(currentSecondary[c], targetSecondary[c], lerpFactor);
    }

    // Decay scroll velocity
    scrollVelocity *= 0.91;

    // Clear with obsidian velvet base
    ctx.clearRect(0, 0, width, height);

    // Subtle pointer / top ambient radial glow
    const gx = width * (hasPointer ? lerp(0.5, pointerX, 0.35) : 0.5);
    const gy = height * (hasPointer ? lerp(0.28, pointerY, 0.25) : 0.24);
    const halo = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(width, height) * 0.72);
    halo.addColorStop(0, rgba(currentPrimary, 0.22));
    halo.addColorStop(0.48, rgba(currentSecondary, 0.09));
    halo.addColorStop(1, "rgba(7, 8, 12, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    // Flowing Aurora Silk Ribbons
    drawRibbon(t, 0, 0.42, 48, 4.2, currentPrimary, 0.14);
    drawRibbon(t, 1, 0.56, 56, 3.4, currentSecondary, 0.10);
    drawRibbon(t, 2, 0.70, 42, 5.1, currentPrimary, 0.08);

    // Luminous Depth Particles
    const scrollShift = (window.scrollY || 0) * 0.00025;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!staticOnly) {
        p.x += p.speedX;
        p.y += p.speedY - Math.min(0.003, scrollVelocity * 0.00008 * p.depth);
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;
        if (p.y < -0.05) p.y = 1.05;
        if (p.y > 1.05) p.y = -0.05;
      }

      const px = p.x * width;
      const py = ((p.y - scrollShift * p.depth) % 1 + 1) % 1 * height;
      const pulse = 0.75 + 0.25 * Math.sin(t * 1.4 + p.phase);
      const col = i % 2 === 0 ? currentSecondary : currentPrimary;

      ctx.beginPath();
      ctx.arc(px, py, p.size * pulse, 0, Math.PI * 2);
      ctx.fillStyle = rgba(col, p.alpha * pulse);
      ctx.fill();
    }

    // Confetti Burst Layer
    for (let i = confetti.length - 1; i >= 0; i--) {
      const cf = confetti[i];
      cf.x += cf.vx;
      cf.y += cf.vy;
      cf.vy += 0.24;
      cf.vx *= 0.985;
      cf.rot += cf.vRot;
      cf.life -= 1;

      if (cf.life <= 0 || cf.y > height + 30) {
        confetti.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(cf.x, cf.y);
      ctx.rotate(cf.rot);
      ctx.globalAlpha = Math.min(1, cf.life / 28);
      ctx.fillStyle = cf.color;
      ctx.fillRect(-cf.w * 0.5, -cf.h * 0.5, cf.w, cf.h);
      ctx.restore();
    }
  }

  function loop(now) {
    renderFrame(now, false);
    window.requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY || 0;
      scrollVelocity = Math.min(90, scrollVelocity + Math.abs(y - lastScrollY) * 0.45);
      lastScrollY = y;
      if (reducedMotion) renderFrame(performance.now(), true);
    },
    { passive: true }
  );

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (e) => {
        pointerX = e.clientX / Math.max(width, 1);
        pointerY = e.clientY / Math.max(height, 1);
        hasPointer = true;
      },
      { passive: true }
    );
  }

  window.DCPCCanvas = {
    setPalette(primaryRgb, secondaryRgb) {
      if (Array.isArray(primaryRgb) && primaryRgb.length === 3) {
        targetPrimary[0] = primaryRgb[0];
        targetPrimary[1] = primaryRgb[1];
        targetPrimary[2] = primaryRgb[2];
      }
      if (Array.isArray(secondaryRgb) && secondaryRgb.length === 3) {
        targetSecondary[0] = secondaryRgb[0];
        targetSecondary[1] = secondaryRgb[1];
        targetSecondary[2] = secondaryRgb[2];
      }
      if (reducedMotion) renderFrame(performance.now(), true);
    },

    burstConfetti(x, y) {
      const cx = typeof x === "number" ? x : width * 0.5;
      const cy = typeof y === "number" ? y : height * 0.72;
      for (let i = 0; i < 64; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = 4 + Math.random() * 8.5;
        confetti.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          life: 95 + Math.floor(Math.random() * 45),
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length]
        });
      }
      if (reducedMotion) renderFrame(performance.now(), true);
    }
  };

  resize();
  if (reducedMotion) {
    renderFrame(performance.now(), true);
  } else {
    window.requestAnimationFrame(loop);
  }
})();
