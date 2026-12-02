/* MargAI — scroll-reveal.js
   Tags existing elements below the hero at runtime and reveals them on scroll.
   Never touches the hero, <header>/<nav> or <footer>. Adds no elements or content.

   Usage (React):
     import { initScrollReveal } from "./scroll-reveal";
     useEffect(() => initScrollReveal({ hero: "#hero, .hero, [data-hero]" }), []);

   Opt out of any element with data-no-reveal.
*/
export function initScrollReveal({ root = document, hero = "[data-hero], .hero, #hero" } = {}) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroEl = root.querySelector(hero);
  const main = root.querySelector("main") || root;

  // Sections below the hero (hero itself is excluded even if it is a <section>)
  const sections = [...main.querySelectorAll("section")].filter(
    (s) => s !== heroEl && !(heroEl && (heroEl.contains(s) || s.contains(heroEl)))
  );
  if (!sections.length) return () => {};

  const skip = (el) =>
    el.closest("header, nav, footer, [data-no-reveal]") || (heroEl && heroEl.contains(el));

  const tag = (el, kind, delay = 0) => {
    if (!el || skip(el) || el.hasAttribute("data-rv")) return;
    el.setAttribute("data-rv", kind);
    el.style.setProperty("--rv-delay", `${delay}ms`);
    targets.push(el);
  };

  const targets = [];
  const cardTags = new Set(["A", "DIV", "LI", "ARTICLE"]);
  const STAGGER = 90;

  sections.forEach((section) => {
    section.setAttribute("data-rv-section", "");

    // 1. Repeated sibling items = cards/steps. Stagger by sibling index.
    const cardEls = new Set();
    section.querySelectorAll("*").forEach((parent) => {
      const kids = [...parent.children].filter((c) => cardTags.has(c.tagName));
      if (kids.length < 2) return;
      const sameTag = kids.every((k) => k.tagName === kids[0].tagName);
      const noHeadingKid = kids.every((k) => !k.querySelector("h1, h2"));
      if (sameTag && noHeadingKid && kids.length === parent.children.length) {
        kids.forEach((k, i) => {
          if (!cardEls.has(k)) {
            cardEls.add(k);
            tag(k, "card", Math.min(i, 6) * STAGGER);
          }
        });
      }
    });

    // 2. Headings, intro text and standalone buttons (not inside a card)
    const free = (el) => ![...cardEls].some((c) => c.contains(el));
    section.querySelectorAll("h2, h3").forEach((h) => free(h) && tag(h, "heading", 0));
    section.querySelectorAll("p").forEach((p) => free(p) && tag(p, "up", 110));
    section.querySelectorAll("a").forEach((a) => free(a) && !a.closest("[data-rv]") && tag(a, "up", 200));
  });

  if (reduce || !("IntersectionObserver" in window)) return () => {};

  document.documentElement.classList.add("rv-ready");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("rv-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  targets.forEach((t) => io.observe(t));

  return () => {
    io.disconnect();
    document.documentElement.classList.remove("rv-ready");
    targets.forEach((t) => {
      t.removeAttribute("data-rv");
      t.classList.remove("rv-in");
      t.style.removeProperty("--rv-delay");
    });
  };
}
