/* ============================================================
   PIRGL — site interactions
   ============================================================ */

/* ---------- Background scenes (auto-cycle paused for now) ---------- */
const AUTO_CYCLE_SCENES = true;           // set false to pause cycling
const SCENE_DUR = 6500;                    // ms per scene when cycling

const sceneEls = Array.from(document.querySelectorAll(".scene"));
const sceneLabel = document.querySelector(".scene-label");
const sceneLabelName = document.getElementById("sceneLabelName");
const sceneLabelIndex = document.getElementById("sceneLabelIndex");

let sceneIdx = 0;

/* Inject non-breaking space after standalone "I", "a", "A" so the
   letter never ends a line — used when we set the cycling quote text. */
function fixOrphans(text) {
  return text.replace(/(^|[\s ])([IaA])\s+/g, "$1$2 ");
}

function showScene(i) {
  sceneEls.forEach((el, k) => el.classList.toggle("is-active", k === i));
  const sceneEl = sceneEls[i];
  if (!sceneEl) return;

  if (sceneLabel) sceneLabel.classList.add("is-changing");
  const heroQuote = document.querySelector(".hero-quote");
  if (heroQuote) {
    heroQuote.classList.add("is-changing");
    heroQuote.classList.remove("show-source");  // hide source on quote transition
  }

  setTimeout(() => {
    if (sceneLabelName) sceneLabelName.textContent = sceneEl.dataset.name || "";
    if (sceneLabelIndex) sceneLabelIndex.textContent = String(i + 1).padStart(2, "0");
    if (sceneLabel) sceneLabel.classList.remove("is-changing");

    const quoteText = document.querySelector(".hero-quote-text");
    const quoteAuthor = document.querySelector(".hero-quote-author");
    if (quoteText && sceneEl.dataset.quote) {
      quoteText.textContent = fixOrphans(sceneEl.dataset.quote);
    }
    if (quoteAuthor && sceneEl.dataset.author) {
      quoteAuthor.textContent = "— " + sceneEl.dataset.author;
    }
    if (heroQuote) heroQuote.classList.remove("is-changing");
  }, 420);
}

let cycleTimerId = null;

function startAutoCycle() {
  if (cycleTimerId) clearInterval(cycleTimerId);
  if (!AUTO_CYCLE_SCENES || sceneEls.length <= 1) return;
  cycleTimerId = setInterval(() => {
    sceneIdx = (sceneIdx + 1) % sceneEls.length;
    showScene(sceneIdx);
  }, SCENE_DUR);
}

function goToScene(direction) {
  sceneIdx = (sceneIdx + direction + sceneEls.length) % sceneEls.length;
  showScene(sceneIdx);
  startAutoCycle();   // reset the timer so a fresh interval starts after manual nav
}

const prevBtn = document.querySelector(".scene-nav-prev");
const nextBtn = document.querySelector(".scene-nav-next");
if (prevBtn) prevBtn.addEventListener("click", () => goToScene(-1));
if (nextBtn) nextBtn.addEventListener("click", () => goToScene(1));

/* ---------- Click hero-quote to reveal source ---------- */
const heroQuoteEl = document.querySelector(".hero-quote");
const heroQuoteSourceEl = document.querySelector(".hero-quote-source");

if (heroQuoteEl) {
  heroQuoteEl.addEventListener("click", () => {
    const currentScene = sceneEls[sceneIdx];
    if (!currentScene || !heroQuoteSourceEl) return;
    const showing = heroQuoteEl.classList.contains("show-source");
    if (showing) {
      heroQuoteEl.classList.remove("show-source");
    } else {
      heroQuoteSourceEl.textContent = currentScene.dataset.source || "";
      heroQuoteEl.classList.add("show-source");
    }
  });
}

startAutoCycle();

/* ---------- Header scroll state ---------- */
function onScroll() {
  if (window.scrollY > 12) {
    document.body.classList.add("scrolled");
  } else {
    document.body.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal-on-scroll with stagger ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        // Stagger: delay based on this element's position among
        // its sibling .reveal elements (capped so long lists don't drag)
        const parent = e.target.parentElement;
        const siblings = parent
          ? Array.from(parent.querySelectorAll(":scope > .reveal"))
          : [];
        const idx = siblings.indexOf(e.target);
        const delay = Math.min(Math.max(idx, 0), 6) * 80;
        e.target.style.transitionDelay = `${delay}ms`;
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- CV scroll progress (vertical line filling as user scrolls) ---------- */
(function () {
  const cvSection = document.querySelector(".experience");
  const cvProgress = document.querySelector(".cv-progress");
  if (!cvSection || !cvProgress) return;

  function updateCvProgress() {
    const sectionRect = cvSection.getBoundingClientRect();
    const labelEl = cvSection.querySelector(".section-label");
    if (!labelEl) return;
    const labelRect = labelEl.getBoundingClientRect();
    const winH = window.innerHeight;
    // 0% when "04 Curriculum Vitae" label first reaches the viewport bottom.
    // 100% when the section has scrolled by exactly its own height past that
    // moment — which is the same instant the next section's label hits the
    // bottom of the viewport.
    const progress = Math.max(0, Math.min(1, (winH - labelRect.top) / sectionRect.height));
    cvProgress.style.setProperty("--cv-progress", `${(progress * 100).toFixed(2)}%`);
  }

  window.addEventListener("scroll", updateCvProgress, { passive: true });
  window.addEventListener("resize", updateCvProgress, { passive: true });
  updateCvProgress();
})();

/* ---------- Subtle scroll-driven hue shift on --bg-dark ---------- */
(function () {
  const root = document.documentElement;
  // Ve světlém režimu se posun odstínu nepoužívá – barvy řídí CSS proměnné.
  const isLight = () => root.getAttribute("data-theme") === "light";
  // Warm at top, cool at bottom
  const warm = { r: 12, g: 13, b: 10 };  // #0c0d0a
  const cool = { r: 8,  g: 11, b: 22 };  // #080b16

  function lerp(a, b, t) {
    return Math.round(a + (b - a) * t);
  }

  function updateHue() {
    if (isLight()) { root.style.removeProperty("--bg-dark"); return; }
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (docH <= 0) return;
    const t = Math.max(0, Math.min(1, window.scrollY / docH));
    const r = lerp(warm.r, cool.r, t);
    const g = lerp(warm.g, cool.g, t);
    const b = lerp(warm.b, cool.b, t);
    root.style.setProperty("--bg-dark", `rgb(${r}, ${g}, ${b})`);
  }

  window.addEventListener("scroll", updateHue, { passive: true });
  window.addEventListener("resize", updateHue, { passive: true });
  window.addEventListener("pirgl-theme", updateHue);
  updateHue();
})();

/* ---------- Typography: prevent single-letter orphans ----------
   Replaces the space after standalone "I", "a", "A" with a non-breaking
   space so the letter never ends a line. Walks text nodes only, so any
   <strong>/<em> tags inside the paragraphs stay intact. */
(function preventOrphans() {
  const targets = document.querySelectorAll(
    ".about-copy, .hero-intro-copy, .exp-desc, .project-desc, .contact-headline, .contact-subtitle, .notes-headline, .hero-quote-text"
  );
  const re = /(^|[\s ])([IaA])\s+/g;

  targets.forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach((node) => {
      const original = node.nodeValue;
      const fixed = original.replace(re, "$1$2 ");
      if (fixed !== original) node.nodeValue = fixed;
    });
  });
})();

/* ---------- macOS Dock-style magnify on PIRGL logo letters ---------- */
(function () {
  const logo = document.querySelector(".logo");
  if (!logo) return;
  const letters = Array.from(logo.querySelectorAll(".logo-letter"));
  if (letters.length === 0) return;

  const MAX_DIST = 38;     // px from cursor at which effect ends
  const MAX_SCALE = 1.4;   // peak magnification on the closest letter

  logo.addEventListener("mousemove", (e) => {
    const cursorX = e.clientX;
    letters.forEach((letter) => {
      const rect = letter.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const distance = Math.abs(cursorX - center);
      const proximity = Math.max(0, 1 - distance / MAX_DIST);
      const scale = 1 + proximity * (MAX_SCALE - 1);
      letter.style.transform = `scale(${scale.toFixed(3)})`;
    });
  });

  logo.addEventListener("mouseleave", () => {
    letters.forEach((letter) => {
      letter.style.transform = "";
    });
  });
})();

/* ---------- Year stamp ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Menu sheet open / close ---------- */
const menuTrigger = document.querySelector(".menu-trigger");
const menuClick = document.getElementById("menuClick");
const menuSheet = document.getElementById("menuSheet");
const menuHome = document.querySelector(".menu-home");
const menuLinks = document.querySelectorAll(".menu-link");

function moveLabel(label, event, offsetX = 10, offsetY = -10) {
  if (!label) return;
  label.style.left = `${event.clientX + offsetX}px`;
  label.style.top = `${event.clientY + offsetY}px`;
}

function jitter() {
  if (!menuTrigger) return;
  menuTrigger.classList.remove("is-jittering");
  void menuTrigger.offsetWidth;
  menuTrigger.classList.add("is-jittering");
}

function openMenu() {
  document.body.classList.add("menu-open");
  if (menuSheet) menuSheet.setAttribute("aria-hidden", "false");
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  if (menuSheet) menuSheet.setAttribute("aria-hidden", "true");
}

if (menuTrigger) {
  menuTrigger.addEventListener("mouseenter", () => jitter());
  menuTrigger.addEventListener("mouseleave", () => menuTrigger.classList.remove("is-jittering"));
  menuTrigger.addEventListener("click", openMenu);
}

/* ---------- CLICK label follows the cursor over clickable elements ----------
   Skipped inside the menu sheet and on the PIRGL logo. */
document.querySelectorAll("a, button, .menu-home").forEach((el) => {
  if (el.closest(".menu-sheet")) return;
  if (el.classList.contains("logo")) return;
  el.addEventListener("mouseenter", () => {
    if (menuClick) menuClick.classList.add("visible");
  });
  el.addEventListener("mousemove", (event) => moveLabel(menuClick, event, 12, -12));
  el.addEventListener("mouseleave", () => {
    if (menuClick) menuClick.classList.remove("visible");
  });
});

if (menuHome) menuHome.addEventListener("click", closeMenu);

/* close menu when a menu link is clicked, then smooth-scroll to target */
menuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = link.dataset.target;
    if (!target) return;
    e.preventDefault();
    closeMenu();
    const targetEl = document.getElementById(target);
    if (!targetEl) return;
    setTimeout(() => {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 380); // wait for menu to slide down a bit
  });
});

/* close menu with Escape */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
    closeMenu();
  }
});

/* ---------- Smooth scroll for in-page anchors ---------- */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  // skip menu-links — they have their own handler that also closes the menu
  if (a.classList.contains("menu-link")) return;
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const targetEl = document.querySelector(href);
    if (!targetEl) return;
    e.preventDefault();
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});


/* ============================================================
   FLOATING ISLAND NAV
   ============================================================ */

/* ---------- Shrink + lift on scroll + reveal PIRGL past hero ---------- */
(function () {
  const nav = document.querySelector(".island-nav");
  if (!nav) return;
  const hero = document.getElementById("top");
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");

    // Continuous reveal: as hero exits viewport, --reveal glides from 0 to 1.
    // Reveal starts when hero bottom is 70% down the viewport, completes just
    // after the hero clears the top. The island brand + bubble opacity/offset
    // are driven directly by this var — no sudden class flip, no "pop".
    if (hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      const vh = window.innerHeight;
      const start = vh * 0.65;   // begin fade-in (hero bottom here = reveal 0)
      const end   = vh * 0.05;   // fully revealed (hero bottom here = reveal 1)
      const t = Math.max(0, Math.min(1, (start - heroBottom) / (start - end)));
      // Ease-out for a soft arrival (fast at start of scroll range, slow at end)
      const eased = 1 - Math.pow(1 - t, 2);
      nav.style.setProperty("--reveal", eased.toFixed(3));
      // Keep .is-past-hero as a boolean flag at the mid-point for other logic
      // (indicator per-link glow, pointer-events on brand).
      nav.classList.toggle("is-past-hero", eased > 0.5);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
})();

/* ---------- Dock-style magnify on island PIRGL letters ---------- */
(function () {
  const brand = document.querySelector(".island-brand");
  if (!brand) return;
  const letters = Array.from(brand.querySelectorAll(".island-brand-letter"));
  if (!letters.length) return;
  const MAX_DIST = 34;
  const MAX_SCALE = 1.55;
  brand.addEventListener("mousemove", (e) => {
    const cx = e.clientX;
    letters.forEach((l) => {
      const r = l.getBoundingClientRect();
      const c = r.left + r.width / 2;
      const d = Math.abs(cx - c);
      const p = Math.max(0, 1 - d / MAX_DIST);
      const scale = 1 + p * (MAX_SCALE - 1);
      l.style.transform = `scale(${scale.toFixed(3)})`;
    });
  });
  brand.addEventListener("mouseleave", () => {
    letters.forEach((l) => { l.style.transform = ""; });
  });
})();

/* ---------- Continuous Liquid Glass indicator ----------
   Bubble glides smoothly between links based on scroll position. */
(function () {
  const links = Array.from(document.querySelectorAll(".island-link"));
  if (!links.length) return;
  const sections = links.map(l => document.getElementById(l.dataset.section)).filter(Boolean);
  const indicator = document.querySelector(".island-indicator");
  const list = document.querySelector(".island-list");
  if (!indicator || !list || sections.length !== links.length) return;

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (x) => Math.max(0, Math.min(1, x));

  function currentFloatIndex() {
    const viewAnchor = 1;
    for (let i = 0; i < sections.length - 1; i++) {
      const a = sections[i].getBoundingClientRect().top;
      const b = sections[i + 1].getBoundingClientRect().top;
      if (b > viewAnchor) {
        const span = Math.max(1, b - a);
        return i + clamp01((viewAnchor - a) / span);
      }
    }
    return sections.length - 1;
  }

  function position() {
    const nav = document.querySelector(".island-nav");
    const pastHero = nav && nav.classList.contains("is-past-hero");

    const t = currentFloatIndex();
    const i = Math.min(Math.floor(t), links.length - 2);
    const frac = clamp01(t - i);
    const listRect = list.getBoundingClientRect();
    const a = links[i].getBoundingClientRect();
    const b = links[Math.min(i + 1, links.length - 1)].getBoundingClientRect();
    const left = lerp(a.left - listRect.left, b.left - listRect.left, frac);
    const width = lerp(a.width, b.width, frac);
    indicator.style.setProperty("--i-x", `${left}px`);
    indicator.style.width = `${width}px`;

    // On hero (bubble hidden), keep all links uniformly dim — no highlighted one.
    if (!pastHero) {
      links.forEach((l) => l.style.setProperty("--link-glow", "0"));
      return;
    }
    links.forEach((l, idx) => {
      let p = 0;
      if (idx === i) p = 1 - frac;
      else if (idx === i + 1) p = frac;
      l.style.setProperty("--link-glow", p.toFixed(3));
    });
  }

  let rafId = null;
  function schedule() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => { rafId = null; position(); });
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", position);
  position();
})();


/* ============================================================
   NEW FEATURES — Lenis, hero quote parallax, View Transitions, prefetch
   ============================================================ */

/* 2) LENIS smooth scroll ---------------------------------------- */
let __lenis = null;
(function initLenis() {
  if (typeof Lenis === "undefined") return;
  __lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
  });
  function raf(t) { __lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
})();

/* 6) VIEW TRANSITIONS on nav clicks + 8) PREFETCH on hover ----- */
(function navEnhancements() {
  // Collect all internal-anchor nav links (island + menu-sheet + hero CTA)
  const navLinks = document.querySelectorAll(
    '.island-link, .menu-link, a[href^="#"]'
  );

  navLinks.forEach((a) => {
    const href = a.getAttribute("href") || "";
    const target = href.startsWith("#") ? document.querySelector(href) : null;
    if (!target) return;

    // Prefetch on hover: warm up layout + nudge the browser to paint
    a.addEventListener("mouseenter", () => {
      target.getBoundingClientRect();                  // force layout cache
      target.style.willChange = "transform, opacity";  // GPU hint
      setTimeout(() => (target.style.willChange = ""), 1200);
    }, { passive: true });

    // Note: no View Transitions on in-page anchor clicks — VT snapshots the whole
    // page and crossfades, which causes a visible flash and misaligns the island
    // indicator mid-transition. Native smooth scroll via Lenis is already enough.
  });
})();
