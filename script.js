/* ==========================================================================
   PORTFOLIO JAVASCRIPT — Mayur Karkare
   Plain Vanilla JavaScript (no frameworks or libraries)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. DARK / LIGHT MODE TOGGLE (Persisted in localStorage)
     ------------------------------------------------------------------------ */
  const rootElement = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const THEME_STORAGE_KEY = "mayur-portfolio-theme";

  // Helper: Apply a theme ("light" or "dark") and update button accessibility text
  function applyTheme(theme) {
    rootElement.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      const nextLabel =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggleBtn.setAttribute("aria-label", nextLabel);
    }
  }

  // Load saved theme from localStorage, or fall back to OS preference
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  // Toggle theme on button click and save the choice
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = rootElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(newTheme);
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    });
  }

  /* ------------------------------------------------------------------------
     2. MOBILE HAMBURGER MENU
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    if (!hamburgerBtn || !navMenu) return;
    navMenu.classList.remove("is-open");
    hamburgerBtn.classList.remove("is-open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  }

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      hamburgerBtn.classList.toggle("is-open", isOpen);
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a nav link is clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Close menu when pressing Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", (event) => {
      const header = document.getElementById("site-header");
      if (header && !header.contains(event.target)) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. ACTIVE NAVBAR LINK HIGHLIGHT ON SCROLL
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 120; // Offset for sticky header

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* ------------------------------------------------------------------------
     4. SCROLL-REVEAL ANIMATIONS (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Stop observing once revealed so the animation plays once
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    // Fallback for older browsers without IntersectionObserver
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     5. RESUME BUTTON PLACEHOLDER FEEDBACK
     ------------------------------------------------------------------------ */
  const resumeBtn = document.getElementById("resume-btn");
  const resumeNote = document.getElementById("resume-note");

  if (resumeBtn && resumeNote) {
    resumeBtn.addEventListener("click", (event) => {
      // Only show note when href is still the "#" placeholder
      if (resumeBtn.getAttribute("href") === "#") {
        event.preventDefault();
        resumeNote.textContent =
          "Resume link placeholder — replace href=\"#\" in index.html with your resume PDF.";
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. CONTACT FORM VALIDATION & SUCCESS MESSAGE
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const formSuccess = document.getElementById("form-success");

  // Helper: Show or clear an error message for a specific input
  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    input.classList.toggle("input-error", Boolean(message));
  }

  // Basic email pattern check
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    // Clear error state as the user types
    [
      [nameInput, nameError],
      [emailInput, emailError],
      [messageInput, messageError],
    ].forEach(([input, errorEl]) => {
      if (!input) return;
      input.addEventListener("input", () => {
        setFieldError(input, errorEl, "");
        if (formSuccess) formSuccess.hidden = true;
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameValue = nameInput.value.trim();
      const emailValue = emailInput.value.trim();
      const messageValue = messageInput.value.trim();

      let isFormValid = true;

      // Validate Name
      if (nameValue.length < 2) {
        setFieldError(
          nameInput,
          nameError,
          "Please enter your name (at least 2 characters)."
        );
        isFormValid = false;
      } else {
        setFieldError(nameInput, nameError, "");
      }

      // Validate Email
      if (!emailValue) {
        setFieldError(emailInput, emailError, "Please enter your email address.");
        isFormValid = false;
      } else if (!isValidEmail(emailValue)) {
        setFieldError(
          emailInput,
          emailError,
          "Please enter a valid email address (e.g., name@example.com)."
        );
        isFormValid = false;
      } else {
        setFieldError(emailInput, emailError, "");
      }

      // Validate Message
      if (messageValue.length < 10) {
        setFieldError(
          messageInput,
          messageError,
          "Please write a message of at least 10 characters."
        );
        isFormValid = false;
      } else {
        setFieldError(messageInput, messageError, "");
      }

      // If all checks pass, reset the form and show the success banner
      if (isFormValid) {
        contactForm.reset();
        if (formSuccess) {
          formSuccess.hidden = false;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. DYNAMIC FOOTER YEAR
     ------------------------------------------------------------------------ */
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
