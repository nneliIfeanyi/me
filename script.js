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

  // ---- Instant Quote Modal Calculator ----
  const quoteForm = document.getElementById('quoteForm');
  const quoteModalEl = document.getElementById('quoteModal');
  let currentStep = 1;

  if (quoteForm && quoteModalEl) {
    const step1 = document.getElementById('step1Content');
    const step2 = document.getElementById('step2Content');
    const step3 = document.getElementById('step3Content');

    const nextBtn = document.getElementById('nextStepBtn');
    const prevBtn = document.getElementById('prevStepBtn');
    const submitQuoteBtn = document.getElementById('submitQuoteBtn');
    const whatsappQuoteBtn = document.getElementById('whatsappQuoteBtn');
    const quoteAlert = document.getElementById('quoteFormAlert');

    const stepItems = quoteForm.querySelectorAll('.step-item');
    const priceDisplay = document.getElementById('estimatedPriceDisplay');

    function calculateEstimate() {
      const selectedType = quoteForm.querySelector('input[name="projectType"]:checked');
      let minPrice = selectedType ? parseInt(selectedType.dataset.baseMin || 0) : 100000;
      let maxPrice = selectedType ? parseInt(selectedType.dataset.baseMax || 0) : 250000;

      const selectedFeatures = quoteForm.querySelectorAll('.feature-item:checked');
      selectedFeatures.forEach(feature => {
        minPrice += parseInt(feature.dataset.addMin || 0);
        maxPrice += parseInt(feature.dataset.addMax || 0);
      });

      if (priceDisplay) {
        priceDisplay.textContent = `₦${minPrice.toLocaleString()} – ₦${maxPrice.toLocaleString()}`;
      }
      return { minPrice, maxPrice };
    }

    function updateStepUI() {
      step1.classList.add('d-none');
      step2.classList.add('d-none');
      step3.classList.add('d-none');

      stepItems.forEach(item => {
        const stepNum = parseInt(item.dataset.step);
        item.classList.remove('active', 'completed');
        if (stepNum === currentStep) {
          item.classList.add('active');
        } else if (stepNum < currentStep) {
          item.classList.add('completed');
        }
      });

      if (currentStep === 1) {
        step1.classList.remove('d-none');
        prevBtn.classList.add('d-none');
        nextBtn.classList.remove('d-none');
        submitQuoteBtn.classList.add('d-none');
        whatsappQuoteBtn.classList.add('d-none');
      } else if (currentStep === 2) {
        step2.classList.remove('d-none');
        prevBtn.classList.remove('d-none');
        nextBtn.classList.remove('d-none');
        submitQuoteBtn.classList.add('d-none');
        whatsappQuoteBtn.classList.add('d-none');
      } else if (currentStep === 3) {
        step3.classList.remove('d-none');
        prevBtn.classList.remove('d-none');
        nextBtn.classList.add('d-none');
        submitQuoteBtn.classList.remove('d-none');
        whatsappQuoteBtn.classList.remove('d-none');
        calculateEstimate();
      }
    }

    quoteForm.addEventListener('change', calculateEstimate);

    nextBtn.addEventListener('click', () => {
      if (currentStep < 3) {
        currentStep++;
        updateStepUI();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateStepUI();
      }
    });

    whatsappQuoteBtn.addEventListener('click', () => {
      const name = document.getElementById('quoteName').value.trim();
      const email = document.getElementById('quoteEmail').value.trim();
      const phone = document.getElementById('quotePhone').value.trim();
      const timeline = document.getElementById('quoteTimeline').value;
      const notes = document.getElementById('quoteNotes').value.trim();

      if (!name || !email || !phone) {
        quoteForm.classList.add('was-validated');
        return;
      }

      const selectedType = quoteForm.querySelector('input[name="projectType"]:checked')?.value || 'N/A';
      const features = Array.from(quoteForm.querySelectorAll('.feature-item:checked')).map(f => f.value);
      const estText = priceDisplay ? priceDisplay.textContent : '';

      let message = `Hello Stanvic Concepts! I generated an Instant Project Quote on your website:\n\n`;
      message += `📌 *Project Type*: ${selectedType}\n`;
      message += `⚡ *Features*: ${features.length > 0 ? features.join(', ') : 'Standard Features'}\n`;
      message += `⏱️ *Timeline*: ${timeline}\n`;
      message += `💰 *Est. Investment*: ${estText}\n\n`;
      message += `👤 *Client Details*:\n`;
      message += `- Name: ${name}\n`;
      message += `- Email: ${email}\n`;
      message += `- Phone: ${phone}\n`;
      if (notes) {
        message += `- Notes: ${notes}\n`;
      }

      const waUrl = `https://wa.me/2347041184519?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');
    });

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      quoteForm.classList.add('was-validated');

      if (!quoteForm.checkValidity()) {
        return;
      }

      const origText = submitQuoteBtn.innerHTML;
      submitQuoteBtn.disabled = true;
      submitQuoteBtn.innerHTML = 'Submitting… <span class="spinner-border spinner-border-sm ms-1"></span>';

      setTimeout(() => {
        quoteAlert.className = 'alert alert-success mt-3';
        quoteAlert.innerHTML = '<i class="bi bi-check-circle me-2"></i>Quote request submitted! We will review your requirements and get back to you within 24 hours.';
        quoteAlert.classList.remove('d-none');

        submitQuoteBtn.disabled = false;
        submitQuoteBtn.innerHTML = origText;

        setTimeout(() => {
          quoteAlert.classList.add('d-none');
          const modalInstance = bootstrap.Modal.getInstance(quoteModalEl);
          if (modalInstance) modalInstance.hide();
          quoteForm.reset();
          quoteForm.classList.remove('was-validated');
          currentStep = 1;
          updateStepUI();
        }, 3000);
      }, 1200);
    });

    quoteModalEl.addEventListener('hidden.bs.modal', () => {
      currentStep = 1;
      updateStepUI();
      quoteForm.reset();
      quoteForm.classList.remove('was-validated');
      quoteAlert.classList.add('d-none');
    });
  }
});
