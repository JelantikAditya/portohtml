/* ============================================================
   animations.js — scroll reveal, decrypt headline, count-up,
   magnetic buttons, 3D tilt, custom cursor, parallax orbs
   All effects respect prefers-reduced-motion.
   ============================================================ */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ============================================================
     1. Scroll reveal (staggered)
     ============================================================ */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${Math.min(i, 6) * 80}ms`;
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ============================================================
     2. Decrypt / scramble headline (signature effect)
     ============================================================ */
  const scrambleEls = document.querySelectorAll("[data-scramble]");
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/\\#@*";

  function scramble(el, finalText, startDelay) {
    const len = finalText.length;
    let frame = 0;
    const revealSpeed = 0.55; // chars revealed per frame
    el.textContent = "";

    setTimeout(() => {
      const interval = setInterval(() => {
        const revealed = Math.floor(frame * revealSpeed);
        let out = "";
        for (let i = 0; i < len; i++) {
          if (finalText[i] === " ") { out += " "; continue; }
          if (i < revealed) {
            out += finalText[i];
          } else {
            out += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
        el.textContent = out;
        frame++;
        if (revealed >= len) {
          el.textContent = finalText;
          clearInterval(interval);
        }
      }, 35);
    }, startDelay);
  }

  if (reduceMotion) {
    scrambleEls.forEach((el) => (el.textContent = el.dataset.scramble));
  } else {
    scrambleEls.forEach((el, i) => scramble(el, el.dataset.scramble, 350 + i * 450));
  }

  /* ============================================================
     3. Count-up statistics
     ============================================================ */
  const counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const val = (target * eased).toFixed(decimals);
      el.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(tick);
  }

  if (reduceMotion) {
    counters.forEach((el) => {
      const d = parseInt(el.dataset.decimals || "0", 10);
      el.textContent = parseFloat(el.dataset.count).toFixed(d) + (el.dataset.suffix || "");
    });
  } else {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => countObserver.observe(el));
  }

  /* ============================================================
     4. Magnetic buttons
     ============================================================ */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".btn-magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px) scale(1.04)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ============================================================
     5. 3D tilt on project cards
     ============================================================ */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".tilt").forEach((card) => {
      const MAX = 6; // degrees
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * MAX * 2;
        const ry = (px - 0.5) * MAX * 2;
        card.style.transform = `translateY(-8px) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ============================================================
     6. Custom cursor
     ============================================================ */
  if (finePointer && !reduceMotion) {
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    let mx = 0, my = 0, rx = 0, ry = 0;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      document.body.classList.add("cursor-active");
    });

    function renderRing() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(renderRing);
    }
    renderRing();

    document
      .querySelectorAll('a, button, input, textarea, .badge, .filter-btn')
      .forEach((el) => {
        el.addEventListener("mouseenter", () => ring.classList.add("hovering"));
        el.addEventListener("mouseleave", () => ring.classList.remove("hovering"));
      });

    document.addEventListener("mouseleave", () =>
      document.body.classList.remove("cursor-active")
    );
  }

  /* ============================================================
     7. Parallax ambient orbs (follows cursor across whole page)
     ============================================================ */
  if (finePointer && !reduceMotion) {
    const orbs = document.querySelectorAll(".orb");
    window.addEventListener(
      "mousemove",
      (e) => {
        const cx = e.clientX / window.innerWidth - 0.5;
        const cy = e.clientY / window.innerHeight - 0.5;
        orbs.forEach((orb, i) => {
          const depth = (i + 1) * 12;
          orb.style.translate = `${cx * depth}px ${cy * depth}px`;
        });
      },
      { passive: true }
    );
  }
})();
