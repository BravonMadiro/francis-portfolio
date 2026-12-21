// Progressive enhancements. The site works without JS.

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- reveal on scroll ----
if (!prefersReduced && "IntersectionObserver" in window) {
  const targets = document.querySelectorAll(
    ".section-head, .stat, .work-item, .cap, .exp-row, .about-lead, .certs, .toolkit, .contact-big, .contact-sub"
  );

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", `${(i % 4) * 70}ms`);
    io.observe(el);
  });
}

// ---- nav scrollspy ----
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks
  .map((link) => {
    const id = link.getAttribute("href");
    return id && id.startsWith("#") ? document.querySelector(id) : null;
  })
  .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
  const visible = new Map();

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      }

      let bestId = null;
      let bestRatio = 0;
      for (const [id, ratio] of visible) {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      for (const link of navLinks) {
        const match = bestId && link.getAttribute("href") === `#${bestId}`;
        if (match) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.75] }
  );

  sections.forEach((section) => spy.observe(section));
}
