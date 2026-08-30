/**
 * Stanvic Concepts — Portfolio Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---- AOS Init ----
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });

  // ---- Dark Mode Toggle ----
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  const getPreferredTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
      themeToggle.setAttribute(
        'title',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  };

  // Apply on load (FOUC script already set data-theme; keep in sync)
  setTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // React to system preference changes (only if user hasn't chosen manually)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('mainNav');
  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // ---- Close mobile nav on link click ----
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .navbar-nav .btn');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const bsCollapse = navbarCollapse ? new bootstrap.Collapse(navbarCollapse, { toggle: false }) : null;

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
        bsCollapse.hide();
      }
    });
  });

  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---- Contact form validation + fake submit ----
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        return;
      }

      // Simulate successful submission (no backend)
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending… <span class="spinner-border spinner-border-sm ms-1" role="status"></span>';

      setTimeout(() => {
        alertBox.className = 'alert alert-success mt-3';
        alertBox.innerHTML = '<i class="bi bi-check-circle me-2"></i>Thank you! Your message has been received. We’ll get back to you within 24 hours.';
        alertBox.classList.remove('d-none');

        form.reset();
        form.classList.remove('was-validated');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Hide success message after a few seconds
        setTimeout(() => {
          alertBox.classList.add('d-none');
        }, 6000);
      }, 1200);
    });
  }
});
