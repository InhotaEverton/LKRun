document.addEventListener("DOMContentLoaded", () => {
  // --- Lógica do Menu Mobile ---
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });

  // --- Mudança de estilo do Header ao rolar ---
  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("shadow-lg", "py-2", "bg-brand-dark/95");
      header.classList.remove("py-4", "bg-transparent");
    } else {
      header.classList.remove("shadow-lg", "py-2", "bg-brand-dark/95");
      header.classList.add("py-4", "bg-transparent");
    }
  });

  // --- Animação de Scroll (Intersection Observer) ---
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active-reveal");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-up"
  );
  revealElements.forEach((el) => observer.observe(el));
});
