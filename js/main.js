/* ============================================================
   Arcfield Group — site behaviour
   ------------------------------------------------------------
   Same fundamentals as template 1 (mobile nav, scroll reveals)
   plus two new patterns worth knowing:
     4. animated stat counters (IntersectionObserver + rAF)
     5. category filtering on the projects grid (data attributes)
   Everything is guarded so pages without a given element
   simply skip that block — one JS file serves all five pages.
   ============================================================ */

// ---------- 1. Header shadow on scroll ----------
const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
});

// ---------- 2. Mobile nav toggle ----------
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
});

// Close the panel when a link inside it is tapped
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// ---------- 3. Scroll reveals ----------
// IntersectionObserver fires when an element scrolls into view;
// we add .visible once and stop watching that element.
// ioFired tracks whether the observer ran at all — in a healthy
// browser it fires immediately on observe (even for off-screen
// elements), so if it's still false after 800ms we're in an
// environment where IO never runs (some embedded/hidden webviews)
// and we show everything rather than leave the page blank.
let ioFired = false;

const revealObserver = new IntersectionObserver(
  (entries) => {
    ioFired = true;
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

setTimeout(() => {
  if (ioFired) return;
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  // counters can't animate without the observer either — show final values
  document.querySelectorAll(".num[data-count]").forEach((el) => {
    el.textContent = Number(el.dataset.count).toLocaleString();
  });
}, 800);

// ---------- 4. Animated stat counters ----------
// Each <span class="num" data-count="240"> counts from 0 to its
// target the first time it scrolls into view. requestAnimationFrame
// gives a smooth 60fps count tied to real elapsed time, and the
// ease-out curve makes it decelerate near the target instead of
// stopping dead.
function animateCount(el) {
  const target = Number(el.dataset.count);
  const duration = 1400; // ms
  const start = performance.now();

  function tick(now) {
    const t = Math.min((now - start) / duration, 1); // 0 → 1
    const eased = 1 - Math.pow(1 - t, 3);            // cubic ease-out
    el.textContent = Math.round(target * eased).toLocaleString();
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target); // run once only
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".num[data-count]").forEach((el) => countObserver.observe(el));

// ---------- 5. Projects filter ----------
// The buttons carry data-filter, the tiles carry data-category.
// Clicking a button hides every tile whose category doesn't match.
// No re-rendering, no framework — just toggling a CSS class.
const filterBar = document.getElementById("filterBar");
if (filterBar) {
  const tiles = document.querySelectorAll("#projectGrid .tile");

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    // move the active state
    filterBar.querySelector(".active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    tiles.forEach((tile) => {
      const show = filter === "all" || tile.dataset.category === filter;
      tile.classList.toggle("hidden", !show);
      // re-trigger the reveal animation on the ones coming back
      if (show) {
        tile.classList.remove("visible");
        void tile.offsetWidth; // force a reflow so the transition restarts
        tile.classList.add("visible");
      }
    });
  });
}

// ---------- 6. Contact form (static demo) ----------
// Intercepts submit and shows a confirmation instead of sending.
// To make it live: give the <form> a Formspree action + method="POST",
// then delete the preventDefault line and the note logic below.
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = document.getElementById("formNote");

    if (!form.checkValidity()) {
      note.textContent = "Please fill in the required fields (marked *).";
      note.classList.add("show");
      return;
    }
    note.textContent =
      "Thanks — this demo form doesn't send anywhere yet. Wire it to a form service (see js/main.js) to go live.";
    note.classList.add("show");
    form.reset();
  });
}

// ---------- 7. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
