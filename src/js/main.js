(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none), (pointer: coarse)").matches;

  // ---- Contact form setup: fill these from emailjs.com to get a real "send" button.
  // Until you do, the form falls back to opening the visitor's email app.
  const EMAILJS = { service: "YOUR_SERVICE_ID", template: "YOUR_TEMPLATE_ID", key: "YOUR_PUBLIC_KEY" };
  const TO_EMAIL = "shivamkumariitj@gmail.com";

  // Typing effect
  const roles = ["AI / ML Engineer", "Computer Vision Enthusiast", "Systems & Networking Explorer", "CS @ IIT Jodhpur"];
  const typed = document.getElementById("typed");
  let r = 0, c = 0, del = false;
  (function type() {
    const cur = roles[r];
    typed.textContent = cur.slice(0, c);
    if (!del && c < cur.length) { c++; setTimeout(type, 80); }
    else if (del && c > 0) { c--; setTimeout(type, 40); }
    else if (!del) { del = true; setTimeout(type, 1500); }
    else { del = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
  })();

  // Preloader
  addEventListener("load", () => setTimeout(() => document.getElementById("preloader").classList.add("preloader--hide"), 700));

  // Mobile nav
  const menu = document.getElementById("nav-menu");
  document.getElementById("nav-toggle").onclick = () => menu.classList.add("show-menu");
  document.getElementById("nav-close").onclick = () => menu.classList.remove("show-menu");
  document.querySelectorAll(".nav__link").forEach(l => l.addEventListener("click", () => menu.classList.remove("show-menu")));

  // Header blur, progress bar, back-to-top
  const header = document.getElementById("header"), up = document.getElementById("scroll-up"), bar = document.getElementById("scroll-progress");
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("blur-header", y > 40);
    up.classList.toggle("show-scroll", y > 350);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Scroll spy
  const links = document.querySelectorAll(".nav__link");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("active-link", l.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

  // Count-up numbers
  function count(el) {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "", t0 = performance.now();
    (function step(now) {
      const p = Math.min((now - t0) / 1200, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  // Reveal on scroll
  const els = document.querySelectorAll("[data-reveal]");
  const show = el => { el.classList.add("reveal-in"); el.querySelectorAll("[data-count]").forEach(count); };
  if (!reduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es, o) => es.forEach(e => {
      if (e.isIntersecting) { setTimeout(() => show(e.target), +e.target.dataset.revealDelay || 0); o.unobserve(e.target); }
    }), { threshold: .12 });
    els.forEach(e => io.observe(e));
  } else els.forEach(show);

  // Project filter
  const btns = document.querySelectorAll(".filter-btn"), cards = document.querySelectorAll(".project-card");
  btns.forEach(b => b.addEventListener("click", () => {
    btns.forEach(x => x.classList.remove("active")); b.classList.add("active");
    cards.forEach(card => card.classList.toggle("hide", b.dataset.filter !== "all" && card.dataset.category !== b.dataset.filter));
  }));

  // Spotlight hover + mouse glow
  if (!touch) {
    document.querySelectorAll(".card-spotlight").forEach(card => card.addEventListener("mousemove", e => {
      const b = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - b.left + "px");
      card.style.setProperty("--my", e.clientY - b.top + "px");
    }));
    if (!reduced) {
      const glow = document.getElementById("glow");
      addEventListener("mousemove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });
    }
  }

  // Particle background
  const cv = document.getElementById("particles");
  if (cv && !reduced) {
    const ctx = cv.getContext("2d"); let w, h, ps = [];
    const init = () => {
      w = cv.width = innerWidth; h = cv.height = innerHeight;
      ps = Array.from({ length: Math.min(80, Math.floor(w * h / 18000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.5 + .6 }));
    };
    (function draw() {
      ctx.clearRect(0, 0, w, h);
      ps.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = "rgba(148,163,184,.5)"; ctx.fill();
        for (let j = i + 1; j < ps.length; j++) {
          const d = Math.hypot(p.x - ps[j].x, p.y - ps[j].y);
          if (d < 120) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(ps[j].x, ps[j].y);
            ctx.strokeStyle = "rgba(99,102,241," + (.16 * (1 - d / 120)) + ")"; ctx.stroke(); }
        }
      });
      requestAnimationFrame(draw);
    })();
    init(); let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(init, 200); });
  }

  // Contact form: EmailJS first, email app as fallback
  const form = document.getElementById("contact-form"), msg = document.getElementById("contact-message");
  const configured = !Object.values(EMAILJS).some(v => v.startsWith("YOUR_"));
  const openMailApp = () => {
    const f = new FormData(form);
    location.href = "mailto:" + TO_EMAIL + "?subject=" + encodeURIComponent("Portfolio message from " + f.get("from_name")) +
      "&body=" + encodeURIComponent(f.get("message") + "\n\nFrom: " + f.get("from_name") + " (" + f.get("reply_to") + ")");
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!configured) { openMailApp(); return; }
    msg.style.color = "#94a3b8"; msg.textContent = "Sending...";
    const fail = () => { msg.style.color = "#f87171"; msg.textContent = "Could not send. Opening your email app instead."; setTimeout(openMailApp, 900); };
    const send = () => emailjs.sendForm(EMAILJS.service, EMAILJS.template, form, EMAILJS.key)
      .then(() => { msg.style.color = "#34d399"; msg.textContent = "Message sent. Thank you!"; form.reset(); })
      .catch(fail);
    if (window.emailjs) return send();
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"; s.onload = send; s.onerror = fail;
    document.head.appendChild(s);
  });

  const hint = document.querySelector(".scroll-hint");
  if (hint) addEventListener("scroll", () => hint.classList.toggle("gone", scrollY > 80), { passive: true });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
