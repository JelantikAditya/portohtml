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
  // The canvas now fills the whole hero section, so it is no longer square.
  let W = 0, H = 0, R = 60, dpr = 1;
  function resize() {
    const rect = wrap.getBoundingClientRect();
    W = Math.max(240, rect.width || 360);
    H = Math.max(240, rect.height || 360);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // bell radius scales with the smaller dimension, with sane bounds
    R = clamp(Math.min(W, H) * 0.11, 46, 90);
  }

  /* ---------- state ---------- */
  const jelly = { x: 0, y: 0, vx: 0, vy: 0 };
  let t = 0;
  // random phase seeds so the drift never repeats exactly
  const seed = { a: Math.random() * 100, b: Math.random() * 100 };

  // pointer / drag interaction (grab the jelly with the left mouse button)
  const pointer = { x: 0, y: 0 };
  let dragging = false;
  const grabRadius = () => R * 1.7;

  function initPos() {
    // start over on the right, clear of the hero text
    jelly.x = W * (W > H ? 0.72 : 0.5);
    jelly.y = H * 0.45;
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
  // Weightless floating ("mengambang"): no propulsion jet. The body drifts on
  // layered slow sine currents and gives a tiny soft lift on each bell pulse,
  // so it hangs and sways in the water rather than darting around. When the
  // user grabs it with the mouse it eases toward the cursor instead.
  function update() {
    if (dragging) {
      // spring toward the pointer, heavily damped for a soft, watery follow
      jelly.vx += (pointer.x - jelly.x) * 0.16;
      jelly.vy += (pointer.y - jelly.y) * 0.16;
      jelly.vx *= 0.72;
      jelly.vy *= 0.72;
    } else {
      // gentle drifting currents (two layered sines per axis)
      const ax =
        Math.sin(t * 0.30 + seed.a) * 0.045 +
        Math.sin(t * 0.13 + seed.b) * 0.028;
      const ay =
        Math.cos(t * 0.23 + seed.b) * 0.040 +
        Math.sin(t * 0.10 + seed.a) * 0.022;
      // a faint pulse-synced lift so the bob feels alive but stays subtle
      const phase = t * PULSE_SPEED;
      const lift = Math.max(0, -Math.cos(phase)) * -0.05;
      jelly.vx += ax;
      jelly.vy += ay + lift;
      // buoyancy drag — settles back to a near-neutral float, no sinking
      jelly.vx *= 0.93;
      jelly.vy *= 0.93;
    }

    // soft boundaries keep it within the stage
    const m = R * 1.4;
    if (jelly.x < m) jelly.vx += (m - jelly.x) * 0.012;
    if (jelly.x > W - m) jelly.vx -= (jelly.x - (W - m)) * 0.012;
    if (jelly.y < m) jelly.vy += (m - jelly.y) * 0.012;
    if (jelly.y > H - m) jelly.vy -= (jelly.y - (H - m)) * 0.012;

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

  /* ---------- drag interaction (left mouse button) ----------
     The wrap is pointer-events:none so page clicks/links keep working; we
     listen on the hero section and only grab when the press lands on the
     jelly itself. */
  const host = wrap.parentElement;

  function toLocal(e) {
    const rect = wrap.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  }
  function nearJelly() {
    return Math.hypot(pointer.x - jelly.x, pointer.y - jelly.y) <= grabRadius();
  }

  host.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return; // left button only
    toLocal(e);
    if (!nearJelly()) return; // let the click pass through to the page
    dragging = true;
    host.style.cursor = "grabbing";
    e.preventDefault(); // avoid text selection while dragging
    // reduced-motion users get no loop; spin one up so the drag is visible
    if (reduceMotion && rafId === null) frame();
  });

  window.addEventListener("pointermove", (e) => {
    toLocal(e);
    if (dragging) return;
    host.style.cursor = nearJelly() ? "grab" : "";
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    host.style.cursor = "";
    // reduced-motion: settle the body, draw one frame, then stop the loop
    if (reduceMotion && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
      jelly.vx = 0;
      jelly.vy = 0;
      render();
    }
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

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
