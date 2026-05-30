/* ============================================================
   CODEALPHA PORTFOLIO — MAIN JAVASCRIPT
   Author  : Geetha Vaishnavi Thatha
   Version : 1.0

   Features covered:
   1.  Navbar – scroll glass effect + active link highlighting
   2.  Hamburger – mobile menu open / close
   3.  Theme Toggle – dark ↔ light with localStorage persistence
   4.  Typewriter Effect – cycling role titles
   5.  Scroll Reveal – IntersectionObserver fade-in for .reveal elements
   6.  Skill Bars – animated progress fills on scroll-into-view
   7.  Counter Animation – stat numbers count up when visible
   8.  Project Filter – show / hide cards by category
   9.  Contact Form – client-side validation + simulated submit
   10. Scroll-to-Top Button – appears after 300 px scroll
   ============================================================ */

/* ─────────────────────────────────────────────────
   UTILITY: Wait for DOM to be fully loaded
   ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════════
     1.  NAVBAR — glass effect on scroll +
         highlight the active section link
     ══════════════════════════════════════════════ */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateNavbar() {
    const scrollY = window.scrollY;

    // Add / remove glass background after 50 px
    navbar.classList.toggle('scrolled', scrollY > 50);

    // Mark active nav link based on which section is in view
    let currentSection = '';
    sections.forEach(sec => {
      const top    = sec.offsetTop - 120;
      const bottom = top + sec.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        currentSection = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar(); // run once on load

  /* ══════════════════════════════════════════════
     2.  HAMBURGER MENU (mobile)
     ══════════════════════════════════════════════ */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-links');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('mobile-open');
    });

    // Close menu when a nav link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('mobile-open');
      });
    });
  }

  /* ══════════════════════════════════════════════
     3.  THEME TOGGLE — dark / light
         Persists preference in localStorage
     ══════════════════════════════════════════════ */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon   = document.getElementById('themeIcon');
  const htmlEl      = document.documentElement;

  // Load saved theme preference
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme');
      const next    = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }

  /* ══════════════════════════════════════════════
     4.  TYPEWRITER EFFECT
         Cycles through an array of role strings
     ══════════════════════════════════════════════ */
  const typewriterEl = document.getElementById('typewriter');

  const roles = [
    'AI & Data Science Student',
    'Python Developer',
    'Data Analyst',
    'Problem Solver',
    'Java Programmer',
  ];

  let roleIndex    = 0;
  let charIndex    = 0;
  let isDeleting   = false;
  let typeDelay    = 120;   // ms per character
  let pauseDelay   = 1800;  // ms pause at full word
  let deleteDelay  = 60;    // ms per deletion

  function typewrite() {
    if (!typewriterEl) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // Typing forward
      typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        // Pause then start deleting
        isDeleting = true;
        setTimeout(typewrite, pauseDelay);
        return;
      }
      setTimeout(typewrite, typeDelay);
    } else {
      // Deleting
      typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting  = false;
        roleIndex   = (roleIndex + 1) % roles.length;
        setTimeout(typewrite, 400); // brief pause before typing next
        return;
      }
      setTimeout(typewrite, deleteDelay);
    }
  }

  // Start typewriter after a short delay so the page has painted
  setTimeout(typewrite, 600);

  /* ══════════════════════════════════════════════
     5.  SCROLL REVEAL — fade-in on enter viewport
         Uses IntersectionObserver (performant)
     ══════════════════════════════════════════════ */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once revealed, stop observing to save resources
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 } // trigger when 12% is visible
  );

  revealElements.forEach(el => revealObserver.observe(el));

  /* ══════════════════════════════════════════════
     6.  SKILL BARS — animate width when in view
     ══════════════════════════════════════════════ */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill      = entry.target;
          const targetPct = fill.getAttribute('data-width') || '0';
          // Small delay so CSS transition looks smooth
          setTimeout(() => {
            fill.style.width = `${targetPct}%`;
          }, 200);
          skillObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillFills.forEach(fill => skillObserver.observe(fill));

  /* ══════════════════════════════════════════════
     7.  COUNTER ANIMATION — stat numbers count up
     ══════════════════════════════════════════════ */
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => counterObserver.observe(el));

  /**
   * Smoothly counts a number element from 0 up to `target`.
   * @param {HTMLElement} el      - The element whose text content is updated
   * @param {number}      target  - The final number to reach
   */
  function animateCounter(el, target) {
    const duration = 1500; // ms
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target; // ensure exact final value
      }
    }

    requestAnimationFrame(step);
  }

  /* ══════════════════════════════════════════════
     8.  PROJECT FILTER BUTTONS
         Toggles .hidden class on project cards
     ══════════════════════════════════════════════ */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button style
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category') || '';

        if (filter === 'all' || category.includes(filter)) {
          card.classList.remove('hidden');
          // Re-trigger reveal animation
          card.classList.remove('visible');
          setTimeout(() => card.classList.add('visible'), 50);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ══════════════════════════════════════════════
     9.  CONTACT FORM — validation + submit handler
     ══════════════════════════════════════════════ */
  const contactForm  = document.getElementById('contactForm');
  const submitBtn    = document.getElementById('submitBtn');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    const name    = contactForm.querySelector('#name');
    const email   = contactForm.querySelector('#email');
    const message = contactForm.querySelector('#message');

    // Clear previous error styles
    [name, email, message].forEach(el => el.classList.remove('input-error'));
    clearFeedback();

    // ── Validation ──
    let valid = true;

    if (!name.value.trim()) {
      name.classList.add('input-error');
      valid = false;
    }

    if (!email.value.trim() || !isValidEmail(email.value)) {
      email.classList.add('input-error');
      valid = false;
    }

    if (!message.value.trim()) {
      message.classList.add('input-error');
      valid = false;
    }

    if (!valid) {
      showFeedback('⚠️ Please fill in all required fields correctly.', 'error');
      return;
    }

    // ── Simulate async submit ──
    submitBtn.disabled    = true;
    submitBtn.innerHTML   = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      submitBtn.disabled  = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      contactForm.reset();
      showFeedback('✅ Message sent! I\'ll get back to you soon.', 'success');
    }, 2000);
  }

  /**
   * Basic email format check.
   * @param {string} email
   * @returns {boolean}
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Show a feedback message below the form.
   * @param {string} msg   - Message text
   * @param {'success'|'error'} type
   */
  function showFeedback(msg, type) {
    if (!formFeedback) return;
    formFeedback.textContent  = msg;
    formFeedback.className    = `form-feedback ${type}`;
    // Auto-clear after 5 s
    setTimeout(clearFeedback, 5000);
  }

  function clearFeedback() {
    if (!formFeedback) return;
    formFeedback.textContent = '';
    formFeedback.className   = 'form-feedback';
  }

  /* ══════════════════════════════════════════════
     10. SCROLL-TO-TOP BUTTON
         Appears when user scrolls past 300 px
     ══════════════════════════════════════════════ */
  const scrollTopBtn = document.getElementById('scrollTop');

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ══════════════════════════════════════════════
     BONUS: Smooth cursor / magnetic effect on
     social links & buttons (optional, lightweight)
     ══════════════════════════════════════════════ */
  const magneticEls = document.querySelectorAll('.btn, .social-link, .overlay-btn');

  magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect   = el.getBoundingClientRect();
      const dx     = e.clientX - (rect.left + rect.width  / 2);
      const dy     = e.clientY - (rect.top  + rect.height / 2);
      const factor = 0.25; // strength (lower = subtler)
      el.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

}); // end DOMContentLoaded
