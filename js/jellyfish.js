/* ============================================================
   jellyfish.js — interactive glowing jellyfish (hero canvas)
   Colors match the aurora background (violet / cyan / pink).
   Follows the cursor; tentacles drag & sway. Respects
   prefers-reduced-motion (renders a single calm frame).
   ============================================================ */
(() => {
  "use strict";

  const canvas = document.getElementById("jellyfish");
  const wrap = document.getElementById("jelly-wrap");
  if (!canvas || !wrap) return;

  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PULSE_SPEED = 1.7; // bell pulse frequency (shared by motion & drawing)

  /* ---------- palette ---------- */
  const VIOLET = [124, 58, 237];
  const CYAN = [34, 211, 238];
  const PINK = [244, 114, 182];
  const WHITE = [255, 255, 255];
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpC = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  /* ---------- sizing ---------- */
  let W = 0, H = 0, R = 60, dpr = 1;
  function resize() {
    const rect = wrap.getBoundingClientRect();
    const size = Math.max(220, Math.min(rect.width, rect.height) || 360);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = size;
    H = size;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = W * 0.15; // bell radius scales with canvas
  }

  /* ---------- state ---------- */
  const jelly = { x: 0, y: 0, vx: 0, vy: 0 };
  let t = 0;
  // random phase seeds so the wander never repeats exactly
  const seed = { a: Math.random() * 100, b: Math.random() * 100 };

  function initPos() {
    jelly.x = W / 2;
    jelly.y = H * 0.48;
    jelly.vx = 0;
    jelly.vy = 0;
  }

  /* ---------- bubbles (ambient) ---------- */
  let bubbles = [];
  function initBubbles() {
    bubbles = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      bubbles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 2 + 0.6,
        sp: Math.random() * 0.25 + 0.08,
        drift: Math.random() * Math.PI * 2,
      });
    }
  }

  /* ---------- drawing helpers ---------- */
  function drawTentacle(rootX, rootY, len, idx, u, pulse) {
    const SEG = 16;
    const baseCol = lerpC(CYAN, PINK, u);
    let px = rootX, py = rootY;
    for (let s = 1; s <= SEG; s++) {
      const f = s / SEG;
      const y = rootY + len * f;
      // organic sine sway, amplitude grows toward the tip
      const sway =
        Math.sin(t * 2.0 + idx * 0.7 + f * 5.5) * (6 + f * 22) * (0.35 + 0.65 * f);
      // inertia: tentacles trail behind the body's motion
      const drag = -jelly.vx * f * 22;
      const breathe = pulse * f * 6;
      const x = rootX + sway + drag + breathe;

      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x, y);
      ctx.lineWidth = lerp(2.6, 0.35, f);
      ctx.lineCap = "round";
      ctx.strokeStyle = rgba(lerpC(baseCol, VIOLET, f * 0.35), lerp(0.55, 0.04, f));
      ctx.stroke();
      px = x;
      py = y;
    }
  }

  function drawOralArm(rootX, rootY, len, idx, pulse) {
    const SEG = 14;
    let px = rootX, py = rootY;
    for (let s = 1; s <= SEG; s++) {
      const f = s / SEG;
      const y = rootY + len * f;
      const sway = Math.sin(t * 1.6 + idx * 1.1 + f * 4) * (10 + f * 16) * (0.4 + 0.6 * f);
      const drag = -jelly.vx * f * 14;
      const x = rootX + sway + drag + pulse * f * 8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x, y);
      ctx.lineWidth = lerp(5, 0.6, f);
      ctx.lineCap = "round";
      ctx.strokeStyle = rgba(lerpC(PINK, VIOLET, f), lerp(0.4, 0.03, f));
      ctx.stroke();
      px = x;
      py = y;
    }
  }

  function drawBell(pulse) {
    const cx = jelly.x;
    const cy = jelly.y;
    const bw = R * 1.2 * (1 - pulse * 0.05);
    const bh = R * 1.0 * (1 + pulse * 0.1);

    ctx.save();

    // dome
    ctx.beginPath();
    ctx.moveTo(cx - bw, cy);
    ctx.bezierCurveTo(cx - bw, cy - bh * 1.55, cx + bw, cy - bh * 1.55, cx + bw, cy);
    // scalloped bottom rim (right -> left)
    const SC = 7;
    for (let s = SC; s >= 1; s--) {
      const x1 = cx - bw + (2 * bw) * ((s - 1) / SC);
      const xMid = cx - bw + (2 * bw) * ((s - 0.5) / SC);
      ctx.quadraticCurveTo(xMid, cy + R * 0.18, x1, cy);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(cx, cy - bh * 1.4, cx, cy + R * 0.2);
    grad.addColorStop(0, rgba(VIOLET, 0.5));
    grad.addColorStop(0.5, rgba(CYAN, 0.4));
    grad.addColorStop(1, rgba(PINK, 0.5));
    ctx.shadowColor = rgba(CYAN, 0.55);
    ctx.shadowBlur = 38;
    ctx.fillStyle = grad;
    ctx.fill();

    // inner luminous core
    ctx.shadowBlur = 0;
    const ig = ctx.createRadialGradient(
      cx, cy - bh * 0.45, 2,
      cx, cy - bh * 0.25, bw * 1.1
    );
    ig.addColorStop(0, rgba(WHITE, 0.4));
    ig.addColorStop(0.4, rgba(CYAN, 0.18));
    ig.addColorStop(1, rgba(VIOLET, 0));
    ctx.fillStyle = ig;
    ctx.fill();

    // rim light
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = rgba(WHITE, 0.18);
    ctx.stroke();

    ctx.restore();
  }

  function drawBubbles() {
    for (const b of bubbles) {
      if (!reduceMotion) {
        b.y -= b.sp;
        b.x += Math.sin(t + b.drift) * 0.18;
        if (b.y < -4) {
          b.y = H + 4;
          b.x = Math.random() * W;
        }
      }
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(CYAN, 0.25);
      ctx.fill();
    }
  }

  /* ---------- main render ---------- */
  // Natural locomotion: the bell contraction provides a propulsion impulse
  // (jet) mostly upward, then the body glides and gently sinks — producing
  // the characteristic bob-and-drift of a real jellyfish.
  function update() {
    const phase = t * PULSE_SPEED;
    // contraction peaks as the bell snaps closed
    const contraction = Math.max(0, -Math.cos(phase));

    // slow organic heading: upward, swaying side to side over time
    const wander =
      Math.sin(t * 0.27 + seed.a) * 0.55 +
      Math.sin(t * 0.11 + seed.b) * 0.33;
    const heading = -Math.PI / 2 + wander; // -90° = up

    // jet thrust on contraction
    const thrust = contraction * contraction * 0.9;
    jelly.vx += Math.cos(heading) * thrust;
    jelly.vy += Math.sin(heading) * thrust;
    jelly.vy += 0.05; // buoyant sink while gliding

    // water drag
    jelly.vx *= 0.94;
    jelly.vy *= 0.94;

    // soft boundaries keep it within the stage
    const m = R * 1.4;
    if (jelly.x < m) jelly.vx += (m - jelly.x) * 0.012;
    if (jelly.x > W - m) jelly.vx -= (jelly.x - (W - m)) * 0.012;
    if (jelly.y < m * 1.05) jelly.vy += (m * 1.05 - jelly.y) * 0.012;
    if (jelly.y > H - m) jelly.vy -= (jelly.y - (H - m)) * 0.014;

    jelly.x += jelly.vx;
    jelly.y += jelly.vy;
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter"; // additive glow

    drawBubbles();

    const pulse = Math.sin(t * PULSE_SPEED); // -1..1 bell contraction

    // tentacles (behind bell)
    const TENT = 11;
    const rimY = jelly.y + R * 0.5;
    for (let i = 0; i < TENT; i++) {
      const u = TENT === 1 ? 0.5 : i / (TENT - 1);
      const rootX = jelly.x + lerp(-R * 1.0, R * 1.0, u);
      const len = R * (2.7 + Math.sin(i * 1.3) * 0.45);
      drawTentacle(rootX, rimY, len, i, u, pulse);
    }

    // oral arms (central, frilly)
    const ARMS = 4;
    for (let i = 0; i < ARMS; i++) {
      const u = (i + 0.5) / ARMS;
      const rootX = jelly.x + lerp(-R * 0.45, R * 0.45, u);
      drawOralArm(rootX, jelly.y + R * 0.35, R * 1.9, i, pulse);
    }

    // bell on top
    drawBell(pulse);

    ctx.globalCompositeOperation = "source-over";
  }

  /* ---------- loop ---------- */
  let rafId = null;
  function frame() {
    t += 0.016;
    update();
    render();
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    resize();
    initPos();
    initBubbles();
    if (reduceMotion) {
      // single calm frame, no animation
      t = 0;
      render();
    } else {
      if (rafId) cancelAnimationFrame(rafId);
      frame();
    }
  }

  /* re-fit on resize (debounced) */
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      initPos();
      initBubbles();
      if (reduceMotion) render();
    }, 150);
  });

  // pause when off-screen to save CPU
  if ("IntersectionObserver" in window && !reduceMotion) {
    const vis = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (!rafId) frame();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        });
      },
      { threshold: 0 }
    );
    vis.observe(canvas);
  }

  start();
})();
