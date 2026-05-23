/* =========================================
   PORTFOLIO - SCRIPT.JS
   Interactivity: Navbar, Typing, AOS,
   Skills, Projects Filter, Form, Back-to-Top
   ========================================= */

"use strict";

/* =====================
   DOM READY
   ===================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavbar();
  initTypingAnimation();
  initScrollAnimations();
  initSkillBars();
  initProjectFilter();
  initContactForm();
  initBackToTop();
});


/* =====================
   1. THEME TOGGLE (Dark / Light)
   ===================== */
function initTheme() {
  const toggle  = document.getElementById("themeToggle");
  const icon    = document.getElementById("themeIcon");
  const htmlEl  = document.documentElement;

  // Load saved preference
  const saved = localStorage.getItem("portfolio-theme") || "dark";
  htmlEl.setAttribute("data-theme", saved);
  updateThemeIcon(saved, icon);

  toggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    const next    = current === "dark" ? "light" : "dark";

    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateThemeIcon(next, icon);
  });
}

function updateThemeIcon(theme, icon) {
  if (theme === "dark") {
    icon.className = "fas fa-sun";
  } else {
    icon.className = "fas fa-moon";
  }
}


/* =====================
   2. NAVBAR (Scroll + Mobile Menu + Active Link)
   ===================== */
function initNavbar() {
  const navbar    = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu= document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks  = document.querySelectorAll(".nav-link");
  const sections  = document.querySelectorAll("section[id]");

  /* --- Scroll: add .scrolled class & update active link --- */
  window.addEventListener("scroll", () => {
    // Navbar background on scroll
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Highlight active nav link based on scroll position
    highlightActiveLink(sections, navLinks);
  }, { passive: true });

  /* --- Mobile menu toggle --- */
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    mobileMenu.classList.toggle("open");
  });

  /* --- Close mobile menu on link click --- */
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      mobileMenu.classList.remove("open");
    });
  });

  /* --- Smooth scroll for all anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function highlightActiveLink(sections, navLinks) {
  let currentId = "";
  const offset  = 120;

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - offset) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("active");
    }
  });
}


/* =====================
   3. TYPING ANIMATION
   ===================== */
function initTypingAnimation() {
  const el    = document.getElementById("typedText");
  if (!el) return;

  const words = [
    "Full-Stack Developer",
    "UI/UX Enthusiast",
    "React Specialist",
    "Problem Solver",
    "Open Source Contributor",
  ];

  let wordIndex  = 0;
  let charIndex  = 0;
  let isDeleting = false;
  let pause      = false;

  function type() {
    if (pause) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = currentWord.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        wordIndex  = (wordIndex + 1) % words.length;
        setTimeout(type, 300);
        return;
      }
      setTimeout(type, 50);
    } else {
      charIndex++;
      el.textContent = currentWord.slice(0, charIndex);

      if (charIndex === currentWord.length) {
        // Pause at full word then start deleting
        pause = true;
        setTimeout(() => {
          pause      = false;
          isDeleting = true;
          type();
        }, 2000);
        return;
      }
      setTimeout(type, 100);
    }
  }

  // Start after a short delay
  setTimeout(type, 800);
}


/* =====================
   4. SCROLL ANIMATIONS (AOS-lite)
   ===================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll("[data-aos]");

  // IntersectionObserver for scroll-triggered animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el    = entry.target;
          const delay = el.getAttribute("data-aos-delay") || 0;

          setTimeout(() => {
            el.classList.add("aos-animate");
          }, parseInt(delay));

          observer.unobserve(el); // Animate only once
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  elements.forEach(el => observer.observe(el));
}


/* =====================
   5. SKILL BARS ANIMATION
   ===================== */
function initSkillBars() {
  const fills   = document.querySelectorAll(".skill-fill");
  const section = document.getElementById("skills");

  if (!section || !fills.length) return;

  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !animated) {
        animated = true;

        fills.forEach((fill, i) => {
          const targetWidth = fill.getAttribute("data-width") + "%";
          // Stagger each bar slightly
          setTimeout(() => {
            fill.style.width = targetWidth;
          }, i * 120);
        });

        observer.unobserve(section);
      }
    },
    { threshold: 0.3 }
  );

  observer.observe(section);
}


/* =====================
   6. PROJECT FILTER
   ===================== */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards      = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      // Show/hide cards with animation
      cards.forEach(card => {
        const category = card.getAttribute("data-category");

        if (filter === "all" || category === filter) {
          card.style.display  = "";
          card.style.opacity  = "0";
          card.style.transform= "scale(0.95)";

          // Force reflow for animation
          requestAnimationFrame(() => {
            setTimeout(() => {
              card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
              card.style.opacity    = "1";
              card.style.transform  = "scale(1)";
            }, 20);
          });
        } else {
          card.style.transition = "opacity 0.3s ease";
          card.style.opacity    = "0";
          card.style.transform  = "scale(0.95)";

          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });
}


/* =====================
   7. CONTACT FORM
   ===================== */
function initContactForm() {
  const form    = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Basic validation
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      shakeForm(form);
      return;
    }

    if (!isValidEmail(email)) {
      shakeForm(form.email);
      return;
    }

    // Simulate submission (replace with real API call)
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';

    setTimeout(() => {
      // Reset form
      form.reset();

      // Show success message
      success.classList.add("show");

      // Re-enable button
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim Pesan';

      // Hide success after 5s
      setTimeout(() => {
        success.classList.remove("show");
      }, 5000);
    }, 1500);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm(el) {
  el.style.animation = "shake 0.4s ease";
  el.addEventListener("animationend", () => {
    el.style.animation = "";
  }, { once: true });

  // Add shake keyframes if not already present
  if (!document.getElementById("shake-style")) {
    const style = document.createElement("style");
    style.id    = "shake-style";
    style.textContent = `
      @keyframes shake {
        0%,100%{transform:translateX(0)}
        20%    {transform:translateX(-8px)}
        40%    {transform:translateX(8px)}
        60%    {transform:translateX(-5px)}
        80%    {transform:translateX(5px)}
      }
    `;
    document.head.appendChild(style);
  }
}


/* =====================
   8. BACK TO TOP BUTTON
   ===================== */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  // Show button after scrolling down 400px
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  // Smooth scroll to top on click
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
