const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Animate on scroll (disabled when reduced motion is requested)
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    ".service-card, .advantage, .section-header, .partner-card, .gallery-item",
  );
  animatedElements.forEach((element) => observer.observe(element));
} else {
  document
    .querySelectorAll(".service-card, .advantage, .section-header, .partner-card, .gallery-item")
    .forEach((element) => {
      element.classList.add("visible");
    });
}

