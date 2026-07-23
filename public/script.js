// ==========================================
// Wish Themes — global background + nav behaviors
// Component-specific JS (gallery search, copy buttons, theme toggle)
// lives scoped inside its Astro component.
// ==========================================

(function () {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const starsContainer = document.getElementById("stars-container");
  let shootingInterval = null;

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function clearStars() {
    if (starsContainer) starsContainer.innerHTML = "";
    if (shootingInterval) {
      clearInterval(shootingInterval);
      shootingInterval = null;
    }
  }

  function createShootingStar() {
    if (!starsContainer) return;
    const s = document.createElement("div");
    s.className = "shooting-star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 50 + "%";
    starsContainer.appendChild(s);
    setTimeout(() => s.remove(), 3000);
  }

  // The cosmic starfield is decorative: only animate it in dark mode, and
  // never when the user prefers reduced motion (helps Lighthouse + a11y).
  function generateStars() {
    clearStars();
    if (!starsContainer || !isDark() || reducedMotion.matches) return;

    const count = 50;
    for (let i = 0; i < count; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = Math.random() * 3 + "s";
      star.style.opacity = String(Math.random() * 0.8 + 0.2);
      if (Math.random() > 0.8) {
        star.style.width = "3px";
        star.style.height = "3px";
      }
      starsContainer.appendChild(star);
    }
    shootingInterval = setInterval(createShootingStar, 8000);
  }

  function init() {
    generateStars();

    // Regenerate (or tear down) the starfield when the theme flips.
    window.addEventListener("themechange", generateStars);
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", generateStars);
    }

    // Smooth scroll for in-page anchor links.
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", function (e) {
        const id = this.getAttribute("href");
        if (!id || id.length <= 1) return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Mobile menu toggle.
    const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
    const navMenu = document.querySelector(".nav-menu");
    if (mobileMenuBtn && navMenu) {
      mobileMenuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        mobileMenuBtn.classList.toggle("active");
      });
    }

    // Footer current year.
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
