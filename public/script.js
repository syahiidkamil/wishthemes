// ==========================================
// WishThemes - Shooting Star Theme JavaScript
// ==========================================

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // ==========================================
  // Stars Background Generation
  // ==========================================

  // Generate random stars - reduced for performance
  const starsContainer = document.getElementById("stars-container");
  const numberOfStars = 50;

  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.opacity = Math.random() * 0.8 + 0.2;

    if (Math.random() > 0.8) {
      star.style.width = "3px";
      star.style.height = "3px";
    }

    starsContainer.appendChild(star);
  }

  // Create shooting stars periodically
  function createShootingStar() {
    const shootingStar = document.createElement("div");
    shootingStar.className = "shooting-star";
    shootingStar.style.left = Math.random() * 100 + "%";
    shootingStar.style.top = Math.random() * 50 + "%";
    starsContainer.appendChild(shootingStar);

    setTimeout(() => {
      shootingStar.remove();
    }, 3000);
  }

  setInterval(createShootingStar, 8000); // Reduced frequency for performance

  // ==========================================
  // Cursor Glow Effect - REMOVED FOR PERFORMANCE
  // ==========================================

  // Cursor glow has been removed to improve performance

  // ==========================================
  // Time-based Accent Effect
  // ==========================================

  function updateAccentTime() {
    const hour = new Date().getHours();
    const body = document.body;

    if (hour >= 20 || hour < 6) {
      // Night time - more vibrant accents
      body.style.setProperty("--accent-opacity", "0.3");
    } else {
      // Day time - subtle accents
      body.style.setProperty("--accent-opacity", "0.15");
    }
  }

  updateAccentTime();
  setInterval(updateAccentTime, 60000); // Update every minute

  // ==========================================
  // Performance Optimization
  // ==========================================

  // Pause animations when not visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = "running";
      } else {
        entry.target.style.animationPlayState = "paused";
      }
    });
  });

  // Observe all animated elements
  document
    .querySelectorAll('[class*="star"], [class*="accent"]')
    .forEach((el) => {
      observer.observe(el);
    });

  // ==========================================
  // Hero Section Interactions
  // ==========================================

  // Removed interactive star catcher for cleaner business focus

  // Smooth scroll for wish buttons
  const wishBtns = document.querySelectorAll(".btn-wish");
  wishBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.dataset.target);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // ==========================================
  // Template Showcase Filtering
  // ==========================================

  const filterBtns = document.querySelectorAll(".filter-btn");
  const templateCards = document.querySelectorAll(".template-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active state
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Filter cards
      const category = btn.dataset.category;

      templateCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "block";
          // Re-trigger animation
          card.style.animation = "none";
          setTimeout(() => {
            card.style.animation = "";
          }, 10);
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // ==========================================
  // Wish Caster Star Map
  // ==========================================

  const canvas = document.getElementById("starMapCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function drawStarMap() {
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw constellation lines
      ctx.strokeStyle = "rgba(123, 97, 255, 0.2)";
      ctx.lineWidth = 1;

      // Random constellation pattern
      const points = [];
      for (let i = 0; i < 8; i++) {
        points.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height
        });
      }

      ctx.beginPath();
      points.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else if (Math.random() > 0.3) {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();

      // Draw stars
      points.forEach((point) => {
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.beginPath();
        ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    window.addEventListener("resize", () => {
      resizeCanvas();
      drawStarMap();
    });

    resizeCanvas();
    drawStarMap();
  }

  // ==========================================
  // Wish Form Submission
  // ==========================================

  const wishForm = document.getElementById("wishForm");
  const wishAnimation = document.getElementById("wishAnimation");

  if (wishForm) {
    wishForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Show shooting star animation
      wishAnimation?.classList.add("active");

      // Success feedback
      setTimeout(() => {
        wishAnimation?.classList.remove("active");
        alert(
          "Your wish has been submitted! We'll notify you when it's ready. ✨"
        );
        wishForm.reset();
      }, 2000);
    });
  }

  // ==========================================
  // Footer Current Year
  // ==========================================

  const currentYearSpan = document.getElementById("currentYear");
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // ==========================================
  // Smooth Scroll for All Internal Links
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // ==========================================
  // Mobile Menu Toggle (if implemented)
  // ==========================================

  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navMenu = document.querySelector(".nav-menu");

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      mobileMenuBtn.classList.toggle("active");
    });
  }

  // ==========================================
  // Parallax Effect - REMOVED FOR PERFORMANCE
  // ==========================================

  // Parallax scrolling removed to improve mobile performance

  // ==========================================
  // Quick Preview Modal
  // ==========================================

  const previewBtns = document.querySelectorAll(".preview-btn");

  previewBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const templateName = this.dataset.template;

      // Create simple preview modal
      const modal = document.createElement("div");
      modal.className = "preview-modal";
      modal.innerHTML = `
                <div class="preview-modal-content accent-glass">
                    <button class="preview-close">&times;</button>
                    <h3>Quick Preview: ${templateName}</h3>
                    <p>Preview functionality coming soon!</p>
                    <p>This template includes:</p>
                    <ul>
                        <li>✓ Fully responsive design</li>
                        <li>✓ SEO optimization</li>
                        <li>✓ Performance optimized</li>
                        <li>✓ Ready to customize</li>
                    </ul>
                    <a href="https://gumroad.com/l/${templateName}" class="btn btn-primary">
                        <span>⚡</span> Get This Template - $2
                    </a>
                </div>
            `;

      document.body.appendChild(modal);

      // Add styles
      const style = document.createElement("style");
      style.textContent = `
                .preview-modal {
                    position: fixed;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    padding: 2rem;
                }
                .preview-modal-content {
                    max-width: 600px;
                    width: 100%;
                    padding: 2rem;
                    border-radius: 1rem;
                    position: relative;
                    text-align: center;
                }
                .preview-close {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    color: white;
                    font-size: 2rem;
                    cursor: pointer;
                    transition: transform 0.3s;
                }
                .preview-close:hover {
                    transform: rotate(90deg);
                }
            `;
      document.head.appendChild(style);

      // Close modal
      const closeBtn = modal.querySelector(".preview-close");
      closeBtn.addEventListener("click", () => {
        modal.remove();
        style.remove();
      });
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.remove();
          style.remove();
        }
      });
    });
  });

  // ==========================================
  // Template Card Hover Effects
  // ==========================================

  templateCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      const stars = this.querySelectorAll(".floating-star");
      stars.forEach((star, index) => {
        star.style.animationPlayState = "running";
      });
    });

    card.addEventListener("mouseleave", function () {
      const stars = this.querySelectorAll(".floating-star");
      stars.forEach((star, index) => {
        star.style.animationPlayState = "paused";
      });
    });
  });

  // ==========================================
  // Testimonials Animation
  // ==========================================

  const testimonialCards = document.querySelectorAll('.testimonial-card');
  
  // Intersection Observer for fade-in animation
  const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '50px'
  });

  // Initial state for testimonials
  testimonialCards.forEach((card) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    testimonialObserver.observe(card);
  });

  // Add hover effect for testimonial stars
  testimonialCards.forEach((card) => {
    const stars = card.querySelectorAll('.star');
    
    card.addEventListener('mouseenter', () => {
      stars.forEach((star, index) => {
        setTimeout(() => {
          star.style.transform = 'scale(1.2) rotate(10deg)';
          star.style.transition = 'transform 0.3s ease';
        }, index * 50);
      });
    });

    card.addEventListener('mouseleave', () => {
      stars.forEach((star) => {
        star.style.transform = 'scale(1) rotate(0deg)';
      });
    });
  });

  // ==========================================
  // Initialize Page
  // ==========================================

  console.log("🌟 WishThemes - Business Templates That Actually Convert");
});
