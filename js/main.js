/* ==========================================================================
   Personal Portfolio JavaScript — COMP-105 Assignment 4
   Handles theme toggle, mobile nav, typing effect, scroll reveals,
   skill bars, project filtering & modal, FAQ accordion, copy-email, and form validation.
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "portfolio-theme";

  /* 1. Theme Toggle (Light / Dark) */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const initialTheme = savedTheme || "light";
  root.setAttribute("data-theme", initialTheme);

  const updateThemeButton = (btn) => {
    if (!btn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("title", isDark ? "Light mode" : "Dark mode");
    btn.innerHTML = isDark
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("themeToggle");
    updateThemeButton(themeToggle);

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", nextTheme);
        localStorage.setItem(STORAGE_KEY, nextTheme);
        updateThemeButton(themeToggle);
      });
    }

    /* 2. Mobile Navigation Menu */
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("click", (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
          navLinks.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    /* 3. Dynamic Year in Footer */
    document.querySelectorAll(".js-year").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });

    /* 4. Toast Helper */
    const toast = document.getElementById("toast");
    let toastTimer;
    const showToast = (message) => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    };

    /* 5. Typing Effect on Home Hero */
    const typingEl = document.getElementById("typingText");
    if (typingEl) {
      const phrases = [
        "BS Artificial Intelligence Student",
        "Front-End Web Developer",
        "Problem Solver & Tech Enthusiast",
        "Learning Python, C++ & Modern Web"
      ];
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        typingEl.textContent = phrases[0];
      } else {
        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const tick = () => {
          const current = phrases[phraseIndex];
          if (deleting) {
            charIndex--;
          } else {
            charIndex++;
          }
          typingEl.textContent = current.slice(0, charIndex);

          let delay = deleting ? 42 : 78;
          if (!deleting && charIndex === current.length) {
            deleting = true;
            delay = 1600;
          } else if (deleting && charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 360;
          }
          setTimeout(tick, delay);
        };
        tick();
      }
    }

    /* 6. Scroll Reveal & Skill Bar Animation */
    const revealEls = document.querySelectorAll(".reveal");
    const progressFills = document.querySelectorAll(".progress-fill[data-width]");

    const animateBar = (bar) => {
      bar.style.width = `${bar.getAttribute("data-width")}%`;
    };

    const isInViewport = (el) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
    };

    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("reveal-pending");
              entry.target.classList.add("in-view");
              entry.target.querySelectorAll(".progress-fill[data-width]").forEach(animateBar);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );

      revealEls.forEach((el) => {
        if (isInViewport(el)) {
          el.classList.add("in-view");
          el.querySelectorAll(".progress-fill[data-width]").forEach(animateBar);
        } else {
          el.classList.add("reveal-pending");
          observer.observe(el);
        }
      });

      const barObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateBar(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      progressFills.forEach((bar) => {
        if (isInViewport(bar)) {
          animateBar(bar);
        } else {
          barObserver.observe(bar);
        }
      });
    } else {
      revealEls.forEach((el) => el.classList.add("in-view"));
      progressFills.forEach(animateBar);
    }

    /* 7. Scroll-to-Top Button */
    const scrollTopBtn = document.getElementById("scrollTop");
    if (scrollTopBtn) {
      window.addEventListener("scroll", () => {
        scrollTopBtn.classList.toggle("visible", window.scrollY > 320);
      });
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* 8. Project Category Filtering (projects.html) */
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const projectCards = document.querySelectorAll(".project-card[data-category]");

    if (filterButtons.length && projectCards.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const filter = btn.getAttribute("data-filter");
          filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

          projectCards.forEach((card) => {
            const category = card.getAttribute("data-category");
            const show = filter === "all" || category === filter;
            card.classList.toggle("is-hidden", !show);
          });
        });
      });
    }

    /* 9. Project Detail Modal (projects.html) */
    const modalBackdrop = document.getElementById("projectModal");
    if (modalBackdrop) {
      const modalImg = document.getElementById("modalImg");
      const modalTitle = document.getElementById("modalTitle");
      const modalCategory = document.getElementById("modalCategory");
      const modalDesc = document.getElementById("modalDesc");
      const modalTech = document.getElementById("modalTech");
      const modalHighlights = document.getElementById("modalHighlights");
      const modalClose = document.getElementById("modalClose");

      const closeModal = () => {
        modalBackdrop.classList.remove("open");
        document.body.style.overflow = "";
      };

      document.querySelectorAll("[data-project-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const card = btn.closest(".project-card");
          if (!card) return;

          modalImg.src = card.dataset.image || "";
          modalImg.alt = card.dataset.title || "Project preview";
          modalTitle.textContent = card.dataset.title || "";
          modalCategory.textContent = card.dataset.categoryLabel || "";
          modalDesc.textContent = card.dataset.details || "";

          modalTech.innerHTML = "";
          (card.dataset.tech || "").split(",").forEach((item) => {
            const trimmed = item.trim();
            if (!trimmed) return;
            const span = document.createElement("span");
            span.className = "badge";
            span.textContent = trimmed;
            modalTech.appendChild(span);
          });

          modalHighlights.innerHTML = "";
          (card.dataset.highlights || "").split("|").forEach((item) => {
            const trimmed = item.trim();
            if (!trimmed) return;
            const li = document.createElement("li");
            li.textContent = trimmed;
            modalHighlights.appendChild(li);
          });

          modalBackdrop.classList.add("open");
          document.body.style.overflow = "hidden";
          modalClose?.focus();
        });
      });

      modalClose?.addEventListener("click", closeModal);
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
          closeModal();
        }
      });
    }

    /* 10. Copy Email Button (contact.html) */
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied: ${value}`);
        } catch {
          showToast(`Email: ${value}`);
        }
      });
    });

    /* 11. Contact Form Validation (contact.html) */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      const formStatus = document.getElementById("formStatus");

      const setError = (id, msg) => {
        const input = document.getElementById(id);
        const error = document.getElementById(`${id}Error`);
        if (input) input.classList.toggle("is-invalid", Boolean(msg));
        if (error) error.textContent = msg;
      };

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        const name = contactForm.fullName.value.trim();
        const email = contactForm.email.value.trim();
        const subject = contactForm.subject.value.trim();
        const message = contactForm.message.value.trim();

        if (name.length < 2) {
          setError("fullName", "Please enter your full name (at least 2 characters).");
          valid = false;
        } else {
          setError("fullName", "");
        }

        if (!emailRegex.test(email)) {
          setError("email", "Please enter a valid email address.");
          valid = false;
        } else {
          setError("email", "");
        }

        if (subject.length < 3) {
          setError("subject", "Please enter a short subject.");
          valid = false;
        } else {
          setError("subject", "");
        }

        if (message.length < 15) {
          setError("message", "Message must be at least 15 characters long.");
          valid = false;
        } else {
          setError("message", "");
        }

        if (!valid) {
          formStatus.classList.remove("show", "success");
          return;
        }

        formStatus.textContent = `Thank you, ${name}! Your message has been validated and recorded locally (connect Formspree or EmailJS to receive live emails).`;
        formStatus.classList.add("show", "success");
        showToast("Message validated successfully!");
        contactForm.reset();
      });
    }

    /* 12. FAQ Accordion (contact.html) */
    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const panel = item.querySelector(".accordion-panel");
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
        panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : "0";
      });
    });
  });
})();
