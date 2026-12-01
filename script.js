// ============================================================
// HERO TYPEWRITER
// ============================================================
(function () {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const fullText = "Hey, I'm Giannis.";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    el.textContent = fullText;
    return;
  }

  let i = 0;
  const typingSpeed = 55; // ms per character

  function type() {
    if (i <= fullText.length) {
      el.textContent = fullText.slice(0, i);
      i++;
      setTimeout(type, typingSpeed);
    }
  }

  type();
})();

// Subtle fade-and-rise reveal as sections enter the viewport.
// Respects prefers-reduced-motion by doing nothing (elements are
// already visible by default via the no-JS fallback below).
const revealEls = document.querySelectorAll(".reveal");

if (revealEls.length && "IntersectionObserver" in window) {
  revealEls.forEach((el) => el.classList.add("reveal-armed"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
}
// If IntersectionObserver isn't supported, elements stay in their
// default visible state — nothing to do.
