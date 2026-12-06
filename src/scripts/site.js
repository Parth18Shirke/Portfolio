// Small, dependency-free behaviour for the drafting-sheet portfolio.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1 · Current section in the top bar */
const navLinks = [...document.querySelectorAll("[data-nav]")];
const watched = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);
if ("IntersectionObserver" in window && watched.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        navLinks.forEach((a) =>
          a.dataset.nav === e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")
        );
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  watched.forEach((s) => spy.observe(s));
}

/* 2 · Lines draw in once, numbers measure up along their dimension line */
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const dec = parseInt(el.dataset.dec || "0", 10);
  // Lock the width to the final value so nothing around it shifts while counting.
  el.style.display = "inline-block";
  el.style.minWidth = `${el.getBoundingClientRect().width}px`;
  const dur = 1100;
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = (target * eased).toFixed(dec);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target.toFixed(dec);
  };
  requestAnimationFrame(tick);
}

// Automated browsers (screenshots, crawlers) get the finished drawing.
if (!reduceMotion && !navigator.webdriver && "IntersectionObserver" in window) {
  const drawables = document.querySelectorAll(".measure, .pipeline, .detail");
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-drawn");
        e.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(e.target);
      }
    },
    { threshold: 0.35 }
  );
  drawables.forEach((el) => {
    // Only hide things that start below the fold, so nothing visible on load disappears.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return;
    el.classList.add("will-draw");
    io.observe(el);
  });
  // The hero leader line draws once on load.
  const detail = document.querySelector(".detail");
  if (detail && !detail.classList.contains("will-draw")) {
    detail.classList.add("will-draw");
    requestAnimationFrame(() => requestAnimationFrame(() => detail.classList.add("is-drawn")));
  }
}

/* 3 · Detail bubble: tracks the pointer 1:1, springs home on release */
const bubble = document.querySelector("[data-drag]");
if (bubble) {
  let x = 0, y = 0, vx = 0, vy = 0;
  let startX = 0, startY = 0, lastX = 0, lastY = 0, lastT = 0;
  let dragging = false, raf = 0;
  const LIMIT = 140; // past this the bubble resists (rubber band)

  const rubber = (d) => {
    const a = Math.abs(d);
    if (a <= LIMIT) return d;
    return Math.sign(d) * (LIMIT + (a - LIMIT) * 0.2);
  };
  const paint = () => {
    bubble.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${x * 0.02}deg)`;
  };

  const spring = () => {
    cancelAnimationFrame(raf);
    if (reduceMotion) { x = y = 0; paint(); return; }
    const k = 260, c = 22; // stiffness, damping (≈ bounce 0.2)
    let prev = performance.now();
    const step = (now) => {
      const dt = Math.min(0.032, (now - prev) / 1000);
      prev = now;
      vx += (-k * x - c * vx) * dt;
      vy += (-k * y - c * vy) * dt;
      x += vx * dt;
      y += vy * dt;
      paint();
      if (Math.abs(x) + Math.abs(y) > 0.2 || Math.abs(vx) + Math.abs(vy) > 2) raf = requestAnimationFrame(step);
      else { x = y = vx = vy = 0; paint(); }
    };
    raf = requestAnimationFrame(step);
  };

  bubble.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true;
    cancelAnimationFrame(raf); // catch it mid-flight: keep the current position
    bubble.setPointerCapture(e.pointerId);
    bubble.classList.add("is-dragging");
    startX = e.clientX - x;
    startY = e.clientY - y;
    lastX = e.clientX; lastY = e.clientY; lastT = e.timeStamp;
    vx = vy = 0;
  });
  bubble.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    x = rubber(e.clientX - startX);
    y = rubber(e.clientY - startY);
    const dt = Math.max(1, e.timeStamp - lastT) / 1000;
    vx = (e.clientX - lastX) / dt;
    vy = (e.clientY - lastY) / dt;
    lastX = e.clientX; lastY = e.clientY; lastT = e.timeStamp;
    paint();
  });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    bubble.classList.remove("is-dragging");
    spring(); // seeded with the release velocity
  };
  bubble.addEventListener("pointerup", release);
  bubble.addEventListener("pointercancel", release);
  bubble.addEventListener("lostpointercapture", release);
}

/* 4 · Revision clouds: scalloped outlines drawn around anything still changing */
const NS = "http://www.w3.org/2000/svg";
function cloudPath(w, h, step = 9) {
  // Walk the rectangle clockwise and join the points with outward-bulging arcs.
  const pts = [];
  const nx = Math.max(2, Math.round(w / step)), ny = Math.max(1, Math.round(h / step));
  for (let i = 0; i < nx; i++) pts.push([(w * i) / nx, 0]);
  for (let i = 0; i < ny; i++) pts.push([w, (h * i) / ny]);
  for (let i = nx; i > 0; i--) pts.push([(w * i) / nx, h]);
  for (let i = ny; i > 0; i--) pts.push([0, (h * i) / ny]);
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i <= pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x, y] = pts[i % pts.length];
    const r = Math.hypot(x - x0, y - y0) * 0.58;
    d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}
function drawClouds() {
  document.querySelectorAll("[data-cloud]").forEach((el) => {
    el.querySelector(":scope > .cloud")?.remove();
    const pad = 5;
    const w = el.offsetWidth + pad * 2, h = el.offsetHeight + pad * 2;
    if (!w || !h) return;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "cloud");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", w); svg.setAttribute("height", h);
    svg.style.left = `${-pad}px`; svg.style.top = `${-pad}px`;
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", cloudPath(w, h));
    path.setAttribute("pathLength", "1");
    svg.appendChild(path);
    el.appendChild(svg);
  });
}
drawClouds();
let cloudTimer;
window.addEventListener("resize", () => { clearTimeout(cloudTimer); cloudTimer = setTimeout(drawClouds, 150); });
document.fonts?.ready.then(drawClouds);

if (!reduceMotion && !navigator.webdriver && "IntersectionObserver" in window) {
  const io2 = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("clouds-go");
      io2.unobserve(e.target);
    }
  }, { threshold: 0.4 });
  document.querySelectorAll("[data-cloud]").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.classList.add("clouds-wait");
    io2.observe(el);
  });
}

/* 5 · Entrance + scroll reveals (CSS does the work; JS only flips classes) */
const root = document.documentElement;
if (root.classList.contains("motion")) {
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

  document.querySelectorAll("[data-stagger]").forEach((list) => {
    [...list.children].forEach((c, i) => c.style.setProperty("--d", `${Math.min(i, 8) * 70}ms`));
  });
  const revealIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("in");
      revealIO.unobserve(e.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll("[data-reveal], [data-stagger]").forEach((el) => revealIO.observe(el));

  /* Drafting crosshair with live coordinates (fine pointers only) */
  const hero = document.querySelector(".hero");
  const xh = hero?.querySelector(".xh");
  if (hero && xh && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const v = xh.querySelector(".xh-v"), h = xh.querySelector(".xh-h"), tag = xh.querySelector(".xh-tag");
    let px = 0, py = 0, queued = false;
    const draw = () => {
      queued = false;
      const r = xh.getBoundingClientRect();
      const x = Math.max(0, Math.min(r.width, px - r.left));
      const y = Math.max(0, Math.min(r.height, py - r.top));
      v.style.transform = `translate3d(${x}px,0,0)`;
      h.style.transform = `translate3d(0,${y}px,0)`;
      tag.style.transform = `translate3d(${x + 8}px,${y + 8}px,0)`;
      tag.textContent = `X ${(x * 0.2646).toFixed(1)}  Y ${(y * 0.2646).toFixed(1)} mm`;
    };
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX; py = e.clientY;
      hero.classList.add("is-tracking");
      if (!queued) { queued = true; requestAnimationFrame(draw); }
    });
    hero.addEventListener("pointerleave", () => hero.classList.remove("is-tracking"));
  }
} else {
  document.querySelectorAll("[data-reveal], [data-stagger]").forEach((el) => el.classList.add("in"));
}
